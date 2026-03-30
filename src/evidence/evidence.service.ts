import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateEvidenceDto } from './dto/create-evidence.dto';
import { UpdateEvidenceDto } from './dto/update-evidence.dto';
import { BlockchainService } from '../blockchain/blockchain.service';
import { AccessLogsService } from '../access-logs/access-logs.service';
import { OfficersService } from '../officers/officers.service';
import * as crypto from 'crypto';
import * as fs from 'fs';

@Injectable()
export class EvidenceService {
    constructor(
        private prisma: PrismaService,
        private blockchainService: BlockchainService, // Injected BlockchainService
        private accessLogsService: AccessLogsService,
        private officersService: OfficersService,
    ) { }

    async create(createEvidenceDto: CreateEvidenceDto, user: any) {
        // Check if report exists
        const report = await this.prisma.crimeReport.findUnique({
            where: { id: createEvidenceDto.reportId },
        });
        if (!report) {
            throw new NotFoundException(`CrimeReport with ID ${createEvidenceDto.reportId} not found`);
        }

        // Check if file exists
        const file = await this.prisma.file.findUnique({
            where: { id: createEvidenceDto.fileId },
        });
        if (!file) {
            throw new NotFoundException(`File with ID ${createEvidenceDto.fileId} not found`);
        }

        const evidence = await this.prisma.evidence.create({
            data: createEvidenceDto,
            include: {
                report: true,
                file: true,
            },
        });

        // Create audit entry in DB
        const officerDisplay = user?.type === 'officer' ? await this.getOfficerDisplayName(user.userId) : `System (${user?.userId || 'unknown'})`;

        const accessLog = await this.accessLogsService.log({
            eventType: 'EVIDENCE_CREATED',
            description: `${officerDisplay} created evidence ${evidence.id} for report ${evidence.reportId}`,
            userId: user?.userId || 'system',
            reportId: evidence.reportId,
        });

        // Register evidence and audit on blockchain in the background
        (async () => {
            try {
                // Read file content and compute hash
                const fileBuffer = fs.readFileSync(file.path);
                const fileHash = crypto.createHash('sha256').update(fileBuffer).digest('hex');

                // Wait for evidence creation to be mined because audit entry depends on its existence for the report
                await this.blockchainService.createEvidence(
                    evidence.id,
                    evidence.reportId,
                    fileHash,
                    file.mimeType,
                    true // wait for mining
                );

                const details = `Added evidence ${evidence.id}`;
                const detailsHash = crypto.createHash('sha256').update(details).digest('hex');

                await this.blockchainService.createAuditEntry(
                    accessLog.referenceNumber,
                    evidence.reportId,
                    2, // EVIDENCE_ADDED
                    user?.userId || 'system',
                    detailsHash
                );
            } catch (error) {
                console.error('Failed to add evidence or audit on blockchain:', error);
            }
        })();

        return evidence;
    }

    async findAll() {
        return this.prisma.evidence.findMany({
            include: {
                report: true,
                file: true,
            },
        });
    }

    async findOne(id: string) {
        const evidence = await this.prisma.evidence.findUnique({
            where: { id },
            include: {
                report: true,
                file: true,
            },
        });
        if (!evidence) {
            throw new NotFoundException(`Evidence with ID ${id} not found`);
        }
        return evidence;
    }

    async findByReport(reportId: string) {
        return this.prisma.evidence.findMany({
            where: { reportId },
            include: {
                file: true,
            },
        });
    }

    async update(id: string, updateEvidenceDto: UpdateEvidenceDto, user: any) {
        await this.findOne(id);
        const evidence = await this.prisma.evidence.update({
            where: { id },
            data: updateEvidenceDto,
            include: {
                report: true,
                file: true,
            },
        });

        const officerDisplay = user?.type === 'officer' ? await this.getOfficerDisplayName(user.userId) : `System (${user?.userId || 'unknown'})`;

        await this.accessLogsService.log({
            eventType: 'EVIDENCE_UPDATED',
            description: `${officerDisplay} updated evidence ${id}`,
            userId: user?.userId || 'system',
            reportId: evidence.reportId,
        });

        return evidence;
    }

    async remove(id: string, user: any) {
        const evidence = await this.findOne(id);
        const deleted = await this.prisma.evidence.delete({
            where: { id },
        });

        const officerDisplay = user?.type === 'officer' ? await this.getOfficerDisplayName(user.userId) : `System (${user?.userId || 'unknown'})`;

        await this.accessLogsService.log({
            eventType: 'EVIDENCE_REMOVED',
            description: `${officerDisplay} removed evidence ${id} from system`,
            userId: user?.userId || 'system',
            reportId: evidence.reportId,
        });

        return deleted;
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
