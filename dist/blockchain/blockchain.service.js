"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
var BlockchainService_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.BlockchainService = void 0;
const common_1 = require("@nestjs/common");
const ethers_1 = require("ethers");
const abi_json_1 = __importDefault(require("./abi.json"));
const crypto = __importStar(require("crypto"));
let BlockchainService = BlockchainService_1 = class BlockchainService {
    provider;
    wallet;
    crimeReportingContract;
    logger = new common_1.Logger(BlockchainService_1.name);
    onModuleInit() {
        const rpcUrl = process.env.BLOCKCHAIN_NODE_URL;
        const privateKey = process.env.PRIVATE_KEY;
        const contractAddress = process.env.CRIME_REPORTING_CONTRACT_ADDRESS;
        if (!rpcUrl || !privateKey || !contractAddress) {
            this.logger.warn('Blockchain configuration is missing. Blockchain features will be disabled.');
            return;
        }
        try {
            this.provider = new ethers_1.ethers.JsonRpcProvider(rpcUrl);
            this.wallet = new ethers_1.ethers.Wallet(privateKey, this.provider);
            this.crimeReportingContract = new ethers_1.ethers.Contract(contractAddress, abi_json_1.default, this.wallet);
            this.logger.log('Blockchain service initialized successfully.');
        }
        catch (error) {
            this.logger.error('Failed to initialize blockchain service:', error);
        }
    }
    getUserHash(nid, dob) {
        const dateStr = dob instanceof Date ? dob.toISOString() : dob;
        const combined = `${nid}${dateStr}`;
        return crypto.createHash('sha256').update(combined).digest('hex');
    }
    async createUser(userId, nid, dob, firstName = '', lastName = '', wait = false) {
        if (!this.crimeReportingContract)
            return;
        try {
            const userHashHex = this.getUserHash(nid, dob);
            const userHash = userHashHex.startsWith('0x') ? userHashHex : `0x${userHashHex}`;
            this.logger.log(`Submitting createUser for ${userId} (hash: ${userHash}, wait: ${wait})...`);
            const tx = await this.crimeReportingContract.createUser(userHash, userId, firstName, lastName);
            const confirmationPromise = this.handleTransaction(tx, `User ${userId} creation`);
            if (wait) {
                await confirmationPromise;
            }
            return tx.hash;
        }
        catch (error) {
            this.logger.error(`Error submitting createUser for ${userId}:`, error);
            throw error;
        }
    }
    async getUser(nid, dob) {
        if (!this.crimeReportingContract)
            return null;
        const userHashHex = this.getUserHash(nid, dob);
        const userHash = userHashHex.startsWith('0x') ? userHashHex : `0x${userHashHex}`;
        const rawUser = await this.crimeReportingContract.getUser(userHash);
        return this.formatUser(rawUser);
    }
    async getUserByHash(userHash) {
        if (!this.crimeReportingContract)
            return null;
        const formattedHash = userHash.startsWith('0x') ? userHash : `0x${userHash}`;
        const rawUser = await this.crimeReportingContract.getUser(formattedHash);
        return this.formatUser(rawUser);
    }
    async createReport(reportId, reporterHash, title, reportDataHash, wait = false) {
        if (!this.crimeReportingContract)
            return;
        try {
            const formattedReporterHash = reporterHash.startsWith('0x') ? reporterHash : `0x${reporterHash}`;
            const formattedReportDataHash = reportDataHash.startsWith('0x') ? reportDataHash : ethers_1.ethers.keccak256(ethers_1.ethers.toUtf8Bytes(reportDataHash));
            this.logger.log(`Submitting createReport for ${reportId} (wait: ${wait})...`);
            const tx = await this.crimeReportingContract.createReport(reportId, formattedReporterHash, title, formattedReportDataHash);
            const confirmationPromise = this.handleTransaction(tx, `Report ${reportId} creation`);
            if (wait) {
                await confirmationPromise;
            }
            return tx.hash;
        }
        catch (error) {
            this.logger.error(`Error submitting createReport for ${reportId}:`, error);
            throw error;
        }
    }
    async updateReportStatus(reportId, newStatus, wait = false) {
        if (!this.crimeReportingContract)
            return;
        try {
            this.logger.log(`Ensuring report ${reportId} exists on-chain before update...`);
            await this.ensureReportExists(reportId);
            this.logger.log(`Submitting updateReportStatus for ${reportId} to ${newStatus} (wait: ${wait})...`);
            const tx = await this.crimeReportingContract.updateReportStatus(reportId, newStatus);
            const confirmationPromise = this.handleTransaction(tx, `Report ${reportId} status update`);
            if (wait) {
                await confirmationPromise;
            }
            return tx.hash;
        }
        catch (error) {
            this.logger.error(`Error submitting updateReportStatus for ${reportId}:`, error);
            throw error;
        }
    }
    async getReport(reportId) {
        if (!this.crimeReportingContract)
            return null;
        try {
            const rawReport = await this.crimeReportingContract.getReport(reportId);
            return this.formatReport(rawReport);
        }
        catch (error) {
            return null;
        }
    }
    async getReportsByReporter(reporterHash) {
        if (!this.crimeReportingContract)
            return [];
        const formattedReporterHash = reporterHash.startsWith('0x') ? reporterHash : `0x${reporterHash}`;
        const rawReports = await this.crimeReportingContract.getReportsByReporter(formattedReporterHash);
        return rawReports.map(r => this.formatReport(r));
    }
    async getReportsByTitle(title) {
        if (!this.crimeReportingContract)
            return [];
        const rawReports = await this.crimeReportingContract.getReportsByTitle(title);
        return rawReports.map(r => this.formatReport(r));
    }
    async createEvidence(evidenceId, reportId, fileHash, fileType, wait = false) {
        if (!this.crimeReportingContract)
            return;
        try {
            this.logger.log(`Ensuring report ${reportId} exists on-chain before adding evidence...`);
            await this.ensureReportExists(reportId);
            const formattedFileHash = fileHash.startsWith('0x') ? fileHash : ethers_1.ethers.keccak256(ethers_1.ethers.toUtf8Bytes(fileHash));
            this.logger.log(`Submitting createEvidence for ${evidenceId} (Report ${reportId}, wait: ${wait})...`);
            const tx = await this.crimeReportingContract.createEvidence(evidenceId, reportId, formattedFileHash, fileType);
            const confirmationPromise = this.handleTransaction(tx, `Evidence ${evidenceId} creation`);
            if (wait) {
                await confirmationPromise;
            }
            return tx.hash;
        }
        catch (error) {
            this.logger.error(`Error submitting createEvidence for ${evidenceId}:`, error);
            throw error;
        }
    }
    async getEvidence(evidenceId) {
        if (!this.crimeReportingContract)
            return null;
        try {
            const rawEvidence = await this.crimeReportingContract.getEvidence(evidenceId);
            return this.formatEvidence(rawEvidence);
        }
        catch (error) {
            return null;
        }
    }
    async getEvidenceByReport(reportId) {
        if (!this.crimeReportingContract)
            return [];
        const rawEvidenceList = await this.crimeReportingContract.getEvidenceByReport(reportId);
        return rawEvidenceList.map(e => this.formatEvidence(e));
    }
    async createAuditEntry(logId, reportId, actionType, userId, detailsHash, wait = false) {
        if (!this.crimeReportingContract)
            return;
        try {
            this.logger.log(`Ensuring report ${reportId} exists on-chain before audit entry...`);
            await this.ensureReportExists(reportId);
            const formattedDetailsHash = detailsHash.startsWith('0x') ? detailsHash : ethers_1.ethers.keccak256(ethers_1.ethers.toUtf8Bytes(detailsHash));
            this.logger.log(`Submitting createAuditEntry for ${logId} (wait: ${wait})...`);
            const tx = await this.crimeReportingContract.createAuditEntry(logId, reportId, actionType, userId, formattedDetailsHash);
            const confirmationPromise = this.handleTransaction(tx, `Audit entry ${logId}`);
            if (wait) {
                await confirmationPromise;
            }
            return tx.hash;
        }
        catch (error) {
            this.logger.error(`Error submitting createAuditEntry for ${logId}:`, error);
            throw error;
        }
    }
    async ensureReportExists(reportId, maxRetries = 30, intervalMs = 2000) {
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
    async handleTransaction(tx, description) {
        try {
            this.logger.log(`Waiting for ${description} confirmation (tx: ${tx.hash})...`);
            const receipt = await tx.wait();
            if (receipt && receipt.status === 1) {
                this.logger.log(`${description} confirmed on-chain (tx: ${tx.hash})`);
            }
            else {
                this.logger.warn(`${description} failed on-chain or receipt not found (tx: ${tx.hash})`);
            }
        }
        catch (error) {
            this.logger.error(`Error waiting for ${description} confirmation:`, error);
        }
    }
    async getAuditEntry(logId) {
        if (!this.crimeReportingContract)
            return null;
        try {
            const rawEntry = await this.crimeReportingContract.getAuditEntry(logId);
            return this.formatAuditEntry(rawEntry);
        }
        catch (error) {
            return null;
        }
    }
    async getAuditEntriesByUser(userId) {
        if (!this.crimeReportingContract)
            return [];
        const rawEntries = await this.crimeReportingContract.getAuditEntriesByUser(userId);
        return rawEntries.map(e => this.formatAuditEntry(e));
    }
    async getAuditEntriesByReport(reportId) {
        if (!this.crimeReportingContract)
            return [];
        const rawEntries = await this.crimeReportingContract.getAuditEntriesByReport(reportId);
        return rawEntries.map(e => this.formatAuditEntry(e));
    }
    formatReport(raw) {
        if (!raw || !raw.exists)
            return null;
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
    formatEvidence(raw) {
        if (!raw || !raw.exists)
            return null;
        return {
            evidenceId: raw.evidenceId,
            reportId: raw.reportId,
            fileHash: raw.fileHash,
            fileType: raw.fileType,
            uploadedAt: new Date(Number(raw.uploadedAt) * 1000).toISOString(),
            exists: raw.exists,
        };
    }
    formatAuditEntry(raw) {
        if (!raw || !raw.exists)
            return null;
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
    formatUser(raw) {
        if (!raw || !raw.exists)
            return null;
        return {
            userHash: raw.userHash,
            userId: raw.userId,
            firstName: raw.firstName,
            lastName: raw.lastName,
            registeredAt: new Date(Number(raw.registeredAt) * 1000).toISOString(),
            exists: raw.exists,
        };
    }
};
exports.BlockchainService = BlockchainService;
exports.BlockchainService = BlockchainService = BlockchainService_1 = __decorate([
    (0, common_1.Injectable)()
], BlockchainService);
//# sourceMappingURL=blockchain.service.js.map