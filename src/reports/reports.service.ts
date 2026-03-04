import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CrimeReport, Prisma } from '@prisma/client';
import { BlockchainService } from '../blockchain/blockchain.service';
import { UsersService } from '../users/users.service';
import * as crypto from 'crypto';
import { AccessLogsService } from '../access-logs/access-logs.service';
import { OfficersService } from '../officers/officers.service';

@Injectable()
export class ReportsService {
    private generateReferenceNumber(): string {
        const date = new Date().toISOString().slice(0, 10).replace(/-/g, '');
        const random = Math.floor(1000 + Math.random() * 9000);
        return `CR-${date}-${random}`;
    }

    constructor(
        private prisma: PrismaService,
        private blockchainService: BlockchainService,
        private usersService: UsersService,
        private accessLogsService: AccessLogsService,
        private officersService: OfficersService,
    ) { }

    async getReporterHash(user: any): Promise<string> {
        let reporterHash = 'anonymous';

        if (user && user.type === 'user') {
            const userDetails = await this.usersService.findOne(user.userId);
            if (userDetails) {
                const combined = `${userDetails.nid}${userDetails.dateOfBirth.toISOString()}`;
                reporterHash = crypto.createHash('sha256').update(combined).digest('hex');
            }
        } else if (user && user.type === 'officer') {
            reporterHash = crypto.createHash('sha256').update(user.userId).digest('hex');
        }

        return reporterHash;
    }

    async create(createDto: any, user: any): Promise<CrimeReport> {
        const reporterHash = await this.getReporterHash(user);

        // Prepare data for Prisma, explicitly handling optional fields
        const { assigned_officer_id, ...otherData } = createDto;

        // Remove any empty strings from otherData to avoid Prisma validation issues on optional fields
        Object.keys(otherData).forEach(key => {
            if (otherData[key] === '' || otherData[key] === null) {
                delete otherData[key];
            }
        });

        const data: Prisma.CrimeReportCreateInput = {
            ...otherData,
            reporterHash,
            referenceNumber: this.generateReferenceNumber(),
        };

        // Only include assigned_officer_id if it's a non-empty string
        if (assigned_officer_id && typeof assigned_officer_id === 'string' && assigned_officer_id.trim() !== '') {
            (data as any).assigned_officer_id = assigned_officer_id;
        }

        const report = await this.prisma.crimeReport.create({
            data,
        });

        // Register report on blockchain and log audit
        try {
            // Generate hash of report data: title + description + incident_time
            const reportData = `${report.title}${report.description}${report.incident_time}`;
            const reportDataHash = crypto.createHash('sha256').update(reportData).digest('hex');

            await this.blockchainService.createReport(report.id, reporterHash, report.title, reportDataHash);

            // Create audit entry on blockchain
            const accessLog = await this.accessLogsService.log({
                eventType: 'REPORT_CREATED',
                description: `Report ${report.referenceNumber} created by ${user?.userId || 'unknown'}`,
                userId: user?.userId || 'system',
                reportId: report.id,
            });

            await this.blockchainService.createAuditEntry(
                accessLog.referenceNumber,
                report.id,
                0, // CREATE
                user?.userId || 'system',
                reportDataHash
            );
        } catch (error) {
            console.error('Failed to register report or audit on blockchain:', error);
        }

        return report;
    }

    async findAll(user: any): Promise<CrimeReport[]> {
        const where: Prisma.CrimeReportWhereInput = {};

        if (user.type === 'user') {
            const reporterHash = await this.getReporterHash(user);
            where.reporterHash = reporterHash;
        } else if (user.type === 'officer') {
            if (user.role !== 'ADMIN') {
                where.assigned_officer_id = user.userId;
            }
        }

        const reports = await this.prisma.crimeReport.findMany({
            where,
            include: {
                assigned_officer: true,

            },
        });

        if (user.type === 'officer') {
            await this.accessLogsService.log({
                eventType: 'REPORTS_VIEWED',
                description: `Officer ${user.userId} viewed all reports`,
                userId: user.userId,
            });
        }

        return reports;
    }

    async findOne(id: string, user: any): Promise<CrimeReport | null> {
        const report = await this.prisma.crimeReport.findUnique({
            where: { id },
            include: {
                assigned_officer: true,
            },
        });

        if (report && user.type === 'officer') {
            await this.accessLogsService.log({
                eventType: 'REPORT_VIEWED',
                description: `Officer ${user.userId} viewed report ${id}`,
                userId: user.userId,
                reportId: id,
            });
        }

        return report;
    }

    async update(id: string, data: Prisma.CrimeReportUpdateInput, user: any): Promise<CrimeReport> {
        const report = await this.prisma.crimeReport.update({
            where: { id },
            data,
        });

        const officerDisplay = user?.type === 'officer' ? await this.getOfficerDisplayName(user.userId) : `System (${user?.userId || 'unknown'})`;

        const accessLog = await this.accessLogsService.log({
            eventType: 'REPORT_UPDATED',
            description: `${officerDisplay} updated report ${id}`,
            userId: user?.userId || 'system',
            reportId: id,
        });

        // Update status on blockchain if status was changed and log audit
        try {
            let actionType = 1; // UPDATE
            let details = `Updated report ${id}`;

            if (data.status) {
                // Map NestJS Status to Solidity ReportStatus (roughly)
                // Solidity: SUBMITTED, ACCEPTED, REJECTED, UNDER_REVIEW, ASSIGNED
                // NestJS: SUBMITTED, ACCEPTED, REJECTED, UNDER_REVIEW, ASSIGNED
                let blockchainStatus = 0; // SUBMITTED
                const statusStr = data.status.toString();
                if (statusStr === 'ACCEPTED') {
                    blockchainStatus = 1;
                } else if (statusStr === 'REJECTED') {
                    blockchainStatus = 2;
                } else if (statusStr === 'UNDER_REVIEW') {
                    blockchainStatus = 3;
                } else if (statusStr === 'ASSIGNED') {
                    blockchainStatus = 4;
                }

                await this.blockchainService.updateReportStatus(report.id, blockchainStatus);
                actionType = 3; // STATUS_CHANGE
                details = `Status changed to ${statusStr}`;
            }

            const detailsHash = crypto.createHash('sha256').update(details).digest('hex');
            await this.blockchainService.createAuditEntry(
                accessLog.referenceNumber,
                report.id,
                actionType,
                user?.userId || 'system',
                detailsHash
            );
        } catch (error) {
            console.error('Failed to update report status or audit on blockchain:', error);
        }

        return report;
    }

    async assignOfficer(id: string, officerId: string, user: any): Promise<CrimeReport> {
        // Fetch report with reporterHash for blockchain logging
        const report = await this.prisma.crimeReport.findUnique({ where: { id } });
        if (!report) {
            throw new Error(`Report with ID ${id} not found`);
        }

        const updatedReport = await this.prisma.crimeReport.update({
            where: { id },
            data: {
                assigned_officer_id: officerId,
                status: 'ASSIGNED',
            },
        });

        const officerDisplay = user?.type === 'officer' ? await this.getOfficerDisplayName(user.userId) : `System (${user?.userId || 'unknown'})`;
        const assignedOfficerDisplay = await this.getOfficerDisplayName(officerId);

        const accessLog = await this.accessLogsService.log({
            eventType: 'REPORT_ASSIGNED',
            description: `${officerDisplay} assigned report ${id} to ${assignedOfficerDisplay}`,
            userId: user?.userId || officerId,
            reportId: id,
        });

        // Log status update and audit on blockchain
        try {
            await this.blockchainService.updateReportStatus(updatedReport.id, 4); // 4 = ASSIGNED

            const details = `Assigned to ${assignedOfficerDisplay}`;
            const detailsHash = crypto.createHash('sha256').update(details).digest('hex');

            await this.blockchainService.createAuditEntry(
                accessLog.referenceNumber,
                updatedReport.id,
                3, // ASSIGN
                user?.userId || 'system',
                detailsHash
            );
        } catch (error) {
            console.error('Failed to update report status or audit on blockchain during assignment:', error);
        }

        return updatedReport;
    }

    async updateInvestigativeNotes(id: string, notes: string, user: any): Promise<CrimeReport> {
        const report = await this.prisma.crimeReport.update({
            where: { id },
            data: {
                investigativeNotes: notes,
            },
        });

        const officerDisplay = user?.type === 'officer' ? await this.getOfficerDisplayName(user.userId) : `System (${user?.userId || 'unknown'})`;

        const accessLog = await this.accessLogsService.log({
            eventType: 'REPORT_NOTES_UPDATED',
            description: `${officerDisplay} updated investigative notes for report ${id}`,
            userId: user?.userId || 'system',
            reportId: id,
        });

        // Log audit on blockchain
        try {
            const details = `Updated investigative notes`;
            const detailsHash = crypto.createHash('sha256').update(details).digest('hex');

            await this.blockchainService.createAuditEntry(
                accessLog.referenceNumber,
                id,
                1, // UPDATE
                user?.userId || 'system',
                detailsHash
            );
        } catch (error) {
            console.error('Failed to log audit on blockchain for notes update:', error);
        }

        return report;
    }

    async updateStatus(id: string, status: any, user: any): Promise<CrimeReport> {
        return this.update(id, { status }, user);
    }

    async remove(id: string, user: any): Promise<CrimeReport> {
        const report = await this.prisma.crimeReport.delete({
            where: { id },
        });

        const officerDisplay = user?.type === 'officer' ? await this.getOfficerDisplayName(user.userId) : `System (${user?.userId || 'unknown'})`;

        const accessLog = await this.accessLogsService.log({
            eventType: 'REPORT_REMOVED',
            description: `${officerDisplay} removed report ${id} from system`,
            userId: user?.userId || 'system',
            reportId: id,
        });

        // Log audit on blockchain
        try {
            const details = `Removed report ${id}`;
            const detailsHash = crypto.createHash('sha256').update(details).digest('hex');

            await this.blockchainService.createAuditEntry(
                accessLog.referenceNumber,
                id,
                2, // DELETE
                user?.userId || 'system',
                detailsHash
            );
        } catch (error) {
            console.error('Failed to log audit on blockchain for report removal:', error);
        }

        return report;
    }

    private async getOfficerDisplayName(userId: string): Promise<string> {
        try {
            const officer = await this.officersService.findOne(userId);
            if (officer) {
                return `${officer.rank} ${officer.name}`;
            }
        } catch (error) {
            console.error(`Failed to fetch officer details for ${userId}:`, error);
        }
        return `Officer ${userId}`;
    }
}
