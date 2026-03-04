import { Injectable, OnModuleInit, Logger } from '@nestjs/common';
import { ethers } from 'ethers';
import abi from './abi.json';
import * as crypto from 'crypto';

@Injectable()
export class BlockchainService implements OnModuleInit {
    private provider: ethers.JsonRpcProvider;
    private wallet: ethers.Wallet;
    private crimeReportingContract: ethers.Contract;
    private readonly logger = new Logger(BlockchainService.name);

    onModuleInit() {
        const rpcUrl = process.env.BLOCKCHAIN_NODE_URL;
        const privateKey = process.env.PRIVATE_KEY;
        const contractAddress = process.env.CRIME_REPORTING_CONTRACT_ADDRESS;

        if (!rpcUrl || !privateKey || !contractAddress) {
            this.logger.warn('Blockchain configuration is missing. Blockchain features will be disabled.');
            return;
        }

        try {
            this.provider = new ethers.JsonRpcProvider(rpcUrl);
            this.wallet = new ethers.Wallet(privateKey, this.provider);
            this.crimeReportingContract = new ethers.Contract(contractAddress, abi, this.wallet);
            this.logger.log('Blockchain service initialized successfully.');
        } catch (error) {
            this.logger.error('Failed to initialize blockchain service:', error);
        }
    }

    // ================= USER =================

    private getUserHash(nid: string, dob: string | Date): string {
        const dateStr = dob instanceof Date ? dob.toISOString() : dob;
        const combined = `${nid}${dateStr}`;
        return crypto.createHash('sha256').update(combined).digest('hex');
    }

    async createUser(userId: string, nid: string, dob: string | Date, firstName: string = '', lastName: string = '') {
        if (!this.crimeReportingContract) return;

        try {
            const userHashHex = this.getUserHash(nid, dob);
            const userHash = userHashHex.startsWith('0x') ? userHashHex : `0x${userHashHex}`;

            this.logger.log(`Creating user ${userId} on-chain with hash ${userHash}...`);
            const tx = await this.crimeReportingContract.createUser(userHash, userId, firstName, lastName);
            await tx.wait();
            this.logger.log(`User ${userId} created on-chain`);
            return tx.hash;
        } catch (error) {
            this.logger.error(`Error creating user ${userId} on-chain:`, error);
            throw error;
        }
    }

    async getUser(nid: string, dob: string | Date) {
        if (!this.crimeReportingContract) return null;
        const userHashHex = this.getUserHash(nid, dob);
        const userHash = userHashHex.startsWith('0x') ? userHashHex : `0x${userHashHex}`;
        const rawUser = await this.crimeReportingContract.getUser(userHash);
        return this.formatUser(rawUser);
    }

    async getUserByHash(userHash: string) {
        if (!this.crimeReportingContract) return null;
        const formattedHash = userHash.startsWith('0x') ? userHash : `0x${userHash}`;
        const rawUser = await this.crimeReportingContract.getUser(formattedHash);
        return this.formatUser(rawUser);
    }

    // ================= REPORT =================

    async createReport(reportId: string, reporterHash: string, title: string, reportDataHash: string) {
        if (!this.crimeReportingContract) return;

        try {
            const formattedReporterHash = reporterHash.startsWith('0x') ? reporterHash : `0x${reporterHash}`;
            // ethers.keccak256 already returns 0x prefixed string
            const formattedReportDataHash = reportDataHash.startsWith('0x') ? reportDataHash : ethers.keccak256(ethers.toUtf8Bytes(reportDataHash));

            this.logger.log(`Creating report ${reportId} on-chain for reporter ${reporterHash}...`);
            const tx = await this.crimeReportingContract.createReport(reportId, formattedReporterHash, title, formattedReportDataHash);
            await tx.wait();
            this.logger.log(`Report ${reportId} created on-chain`);
            return tx.hash;
        } catch (error) {
            this.logger.error(`Error creating report ${reportId} on-chain:`, error);
            throw error;
        }
    }

    async updateReportStatus(reportId: string, newStatus: number) {
        if (!this.crimeReportingContract) return;

        try {
            this.logger.log(`Updating report ${reportId} status to ${newStatus} on-chain...`);
            const tx = await this.crimeReportingContract.updateReportStatus(reportId, newStatus);
            await tx.wait();
            this.logger.log(`Report ${reportId} status updated on-chain`);
            return tx.hash;
        } catch (error) {
            this.logger.error(`Error updating report ${reportId} status on-chain:`, error);
            throw error;
        }
    }

    async getReport(reportId: string) {
        if (!this.crimeReportingContract) return null;
        try {
            const rawReport = await this.crimeReportingContract.getReport(reportId);
            return this.formatReport(rawReport);
        } catch (error) {
            return null;
        }
    }

    async getReportsByReporter(reporterHash: string) {
        if (!this.crimeReportingContract) return [];
        const formattedReporterHash = reporterHash.startsWith('0x') ? reporterHash : `0x${reporterHash}`;
        const rawReports = await this.crimeReportingContract.getReportsByReporter(formattedReporterHash);
        return rawReports.map(r => this.formatReport(r));
    }

    async getReportsByTitle(title: string) {
        if (!this.crimeReportingContract) return [];
        const rawReports = await this.crimeReportingContract.getReportsByTitle(title);
        return rawReports.map(r => this.formatReport(r));
    }

    // ================= EVIDENCE =================

    async createEvidence(evidenceId: string, reportId: string, fileHash: string, fileType: string) {
        if (!this.crimeReportingContract) return;

        try {
            const formattedFileHash = fileHash.startsWith('0x') ? fileHash : ethers.keccak256(ethers.toUtf8Bytes(fileHash));

            this.logger.log(`Adding evidence ${evidenceId} to report ${reportId} on-chain...`);
            const tx = await this.crimeReportingContract.createEvidence(
                evidenceId,
                reportId,
                formattedFileHash,
                fileType
            );
            await tx.wait();
            this.logger.log(`Evidence ${evidenceId} added on-chain`);
            return tx.hash;
        } catch (error) {
            this.logger.error(`Error adding evidence ${evidenceId} on-chain:`, error);
            throw error;
        }
    }

    async getEvidence(evidenceId: string) {
        if (!this.crimeReportingContract) return null;
        try {
            const rawEvidence = await this.crimeReportingContract.getEvidence(evidenceId);
            return this.formatEvidence(rawEvidence);
        } catch (error) {
            return null;
        }
    }

    async getEvidenceByReport(reportId: string) {
        if (!this.crimeReportingContract) return [];
        const rawEvidenceList = await this.crimeReportingContract.getEvidenceByReport(reportId);
        return rawEvidenceList.map(e => this.formatEvidence(e));
    }

    // ================= AUDIT =================

    async createAuditEntry(logId: string, reportId: string, actionType: number, userId: string, detailsHash: string) {
        if (!this.crimeReportingContract) return;

        try {
            const formattedDetailsHash = detailsHash.startsWith('0x') ? detailsHash : ethers.keccak256(ethers.toUtf8Bytes(detailsHash));

            this.logger.log(`Creating audit entry ${logId} for report ${reportId} on-chain...`);
            const tx = await this.crimeReportingContract.createAuditEntry(
                logId,
                reportId,
                actionType,
                userId,
                formattedDetailsHash
            );
            await tx.wait();
            this.logger.log(`Audit entry ${logId} created on-chain`);
            return tx.hash;
        } catch (error) {
            this.logger.error(`Error creating audit entry ${logId} on-chain:`, error);
            throw error;
        }
    }

    async getAuditEntry(logId: string) {
        if (!this.crimeReportingContract) return null;
        try {
            const rawEntry = await this.crimeReportingContract.getAuditEntry(logId);
            return this.formatAuditEntry(rawEntry);
        } catch (error) {
            return null;
        }
    }

    async getAuditEntriesByUser(userId: string) {
        if (!this.crimeReportingContract) return [];
        const rawEntries = await this.crimeReportingContract.getAuditEntriesByUser(userId);
        return rawEntries.map(e => this.formatAuditEntry(e));
    }

    async getAuditEntriesByReport(reportId: string) {
        if (!this.crimeReportingContract) return [];
        const rawEntries = await this.crimeReportingContract.getAuditEntriesByReport(reportId);
        return rawEntries.map(e => this.formatAuditEntry(e));
    }

    // ================= FORMATTERS =================

    private formatReport(raw: any) {
        if (!raw || !raw.exists) return null;
        const statusMap = ['SUBMITTED', 'ACCEPTED', 'REJECTED', 'UNDER_REVIEW', 'ASSIGNED'];
        return {
            reportId: raw.reportId,
            reporterHash: raw.reporterHash,
            title: raw.title,
            reportHash: raw.reportHash,
            status: statusMap[Number(raw.status)] || 'UNKNOWN',
            createdAt: new Date(Number(raw.createdAt) * 1000).toISOString(),
            updatedAt: new Date(Number(raw.updatedAt) * 1000).toISOString(),
            exists: raw.exists,
        };
    }

    private formatEvidence(raw: any) {
        if (!raw || !raw.exists) return null;
        return {
            evidenceId: raw.evidenceId,
            reportId: raw.reportId,
            fileHash: raw.fileHash,
            fileType: raw.fileType,
            uploadedAt: new Date(Number(raw.uploadedAt) * 1000).toISOString(),
            exists: raw.exists,
        };
    }

    private formatAuditEntry(raw: any) {
        if (!raw || !raw.exists) return null;
        const actionMap = ['CREATE', 'UPDATE', 'DELETE', 'ASSIGN', 'STATUS_CHANGE', 'EVIDENCE_ADD'];
        return {
            logId: raw.logId,
            reportId: raw.reportId,
            reportTitle: raw.reportTitle,
            actionType: actionMap[Number(raw.actionType)] || 'UNKNOWN',
            performedByUserId: raw.performedByUserId,
            detailsHash: raw.detailsHash,
            timestamp: new Date(Number(raw.timestamp) * 1000).toISOString(),
            exists: raw.exists,
        };
    }

    private formatUser(raw: any) {
        if (!raw || !raw.exists) return null;
        return {
            userHash: raw.userHash,
            userId: raw.userId,
            firstName: raw.firstName,
            lastName: raw.lastName,
            registeredAt: new Date(Number(raw.registeredAt) * 1000).toISOString(),
            exists: raw.exists,
        };
    }
}

