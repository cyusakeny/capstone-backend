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

    async createUser(userId: string, nid: string, dob: string | Date, firstName: string = '', lastName: string = '', wait: boolean = false) {
        if (!this.crimeReportingContract) return;

        try {
            const userHashHex = this.getUserHash(nid, dob);
            const userHash = userHashHex.startsWith('0x') ? userHashHex : `0x${userHashHex}`;

            this.logger.log(`Submitting createUser for ${userId} (hash: ${userHash}, wait: ${wait})...`);
            const tx = await this.crimeReportingContract.createUser(userHash, userId, firstName, lastName);

            // Handle confirmation in the background
            const confirmationPromise = this.handleTransaction(tx, `User ${userId} creation`);

            if (wait) {
                await confirmationPromise;
            }

            return tx.hash;
        } catch (error) {
            this.logger.error(`Error submitting createUser for ${userId}:`, error);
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

    async createReport(reportId: string, reporterHash: string, title: string, reportDataHash: string, wait: boolean = false) {
        if (!this.crimeReportingContract) return;

        try {
            const formattedReporterHash = reporterHash.startsWith('0x') ? reporterHash : `0x${reporterHash}`;
            const formattedReportDataHash = reportDataHash.startsWith('0x') ? reportDataHash : ethers.keccak256(ethers.toUtf8Bytes(reportDataHash));

            this.logger.log(`Submitting createReport for ${reportId} (wait: ${wait})...`);
            const tx = await this.crimeReportingContract.createReport(reportId, formattedReporterHash, title, formattedReportDataHash);

            // Handle confirmation in the background
            const confirmationPromise = this.handleTransaction(tx, `Report ${reportId} creation`);

            if (wait) {
                await confirmationPromise;
            }

            return tx.hash;
        } catch (error) {
            this.logger.error(`Error submitting createReport for ${reportId}:`, error);
            throw error;
        }
    }

    async updateReportStatus(reportId: string, newStatus: number, wait: boolean = false) {
        if (!this.crimeReportingContract) return;

        try {
            // Check if report exists on-chain, wait if not (polling)
            this.logger.log(`Ensuring report ${reportId} exists on-chain before update...`);
            await this.ensureReportExists(reportId);

            this.logger.log(`Submitting updateReportStatus for ${reportId} to ${newStatus} (wait: ${wait})...`);
            const tx = await this.crimeReportingContract.updateReportStatus(reportId, newStatus);

            // Handle confirmation in the background
            const confirmationPromise = this.handleTransaction(tx, `Report ${reportId} status update`);

            if (wait) {
                await confirmationPromise;
            }

            return tx.hash;
        } catch (error) {
            this.logger.error(`Error submitting updateReportStatus for ${reportId}:`, error);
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

    async createEvidence(evidenceId: string, reportId: string, fileHash: string, fileType: string, wait: boolean = false) {
        if (!this.crimeReportingContract) return;

        try {
            // Check if report exists on-chain, wait if not (polling)
            this.logger.log(`Ensuring report ${reportId} exists on-chain before adding evidence...`);
            await this.ensureReportExists(reportId);

            const formattedFileHash = fileHash.startsWith('0x') ? fileHash : ethers.keccak256(ethers.toUtf8Bytes(fileHash));

            this.logger.log(`Submitting createEvidence for ${evidenceId} (Report ${reportId}, wait: ${wait})...`);
            const tx = await this.crimeReportingContract.createEvidence(
                evidenceId,
                reportId,
                formattedFileHash,
                fileType
            );

            // Handle confirmation in the background
            const confirmationPromise = this.handleTransaction(tx, `Evidence ${evidenceId} creation`);

            if (wait) {
                await confirmationPromise;
            }

            return tx.hash;
        } catch (error) {
            this.logger.error(`Error submitting createEvidence for ${evidenceId}:`, error);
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

    async createAuditEntry(logId: string, reportId: string, actionType: number, userId: string, detailsHash: string, wait: boolean = false) {
        if (!this.crimeReportingContract) return;

        try {
            // Check if report exists on-chain, wait if not (polling)
            this.logger.log(`Ensuring report ${reportId} exists on-chain before audit entry...`);
            await this.ensureReportExists(reportId);

            const formattedDetailsHash = detailsHash.startsWith('0x') ? detailsHash : ethers.keccak256(ethers.toUtf8Bytes(detailsHash));

            this.logger.log(`Submitting createAuditEntry for ${logId} (wait: ${wait})...`);
            const tx = await this.crimeReportingContract.createAuditEntry(
                logId,
                reportId,
                actionType,
                userId,
                formattedDetailsHash
            );

            // Handle confirmation in the background
            const confirmationPromise = this.handleTransaction(tx, `Audit entry ${logId}`);

            if (wait) {
                await confirmationPromise;
            }

            return tx.hash;
        } catch (error) {
            this.logger.error(`Error submitting createAuditEntry for ${logId}:`, error);
            throw error;
        }
    }

    /**
     * Polls the blockchain for report existence
     */
    private async ensureReportExists(reportId: string, maxRetries: number = 30, intervalMs: number = 2000): Promise<boolean> {
        for (let i = 0; i < maxRetries; i++) {
            const report = await this.getReport(reportId);
            if (report && report.exists) {
                return true;
            }
            this.logger.log(`Report ${reportId} not found yet, retrying in ${intervalMs}ms... (attempt ${i + 1}/${maxRetries})`);
            await new Promise(resolve => setTimeout(resolve, intervalMs));
        }
        throw new Error(`Report ${reportId} did not appear on blockchain after ${maxRetries} attempts.`);
    }

    /**
     * Helper to handle transaction confirmation in the background
     */
    private async handleTransaction(tx: ethers.ContractTransactionResponse, description: string) {
        try {
            this.logger.log(`Waiting for ${description} confirmation (tx: ${tx.hash})...`);
            const receipt = await tx.wait();
            if (receipt && receipt.status === 1) {
                this.logger.log(`${description} confirmed on-chain (tx: ${tx.hash})`);
            } else {
                this.logger.warn(`${description} failed on-chain or receipt not found (tx: ${tx.hash})`);
            }
        } catch (error) {
            this.logger.error(`Error waiting for ${description} confirmation:`, error);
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
        const actionMap = ['REPORT_CREATED', 'STATUS_UPDATED', 'EVIDENCE_ADDED', 'USER_REGISTERED'];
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

