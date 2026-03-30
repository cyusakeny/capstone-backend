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
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ReportsService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../prisma/prisma.service");
const blockchain_service_1 = require("../blockchain/blockchain.service");
const users_service_1 = require("../users/users.service");
const crypto = __importStar(require("crypto"));
const access_logs_service_1 = require("../access-logs/access-logs.service");
const officers_service_1 = require("../officers/officers.service");
let ReportsService = class ReportsService {
    prisma;
    blockchainService;
    usersService;
    accessLogsService;
    officersService;
    generateReferenceNumber() {
        const date = new Date().toISOString().slice(0, 10).replace(/-/g, '');
        const random = Math.floor(1000 + Math.random() * 9000);
        return `CR-${date}-${random}`;
    }
    constructor(prisma, blockchainService, usersService, accessLogsService, officersService) {
        this.prisma = prisma;
        this.blockchainService = blockchainService;
        this.usersService = usersService;
        this.accessLogsService = accessLogsService;
        this.officersService = officersService;
    }
    async getReporterHash(user) {
        let reporterHash = 'anonymous';
        if (user && user.type === 'user') {
            const userDetails = await this.usersService.findOne(user.userId);
            if (userDetails) {
                const combined = `${userDetails.nid}${userDetails.dateOfBirth.toISOString()}`;
                reporterHash = crypto.createHash('sha256').update(combined).digest('hex');
            }
        }
        else if (user && user.type === 'officer') {
            reporterHash = crypto.createHash('sha256').update(user.userId).digest('hex');
        }
        return reporterHash;
    }
    async create(createDto, user) {
        const reporterHash = await this.getReporterHash(user);
        const { assigned_officer_id, ...otherData } = createDto;
        Object.keys(otherData).forEach(key => {
            if (otherData[key] === '' || otherData[key] === null) {
                delete otherData[key];
            }
        });
        const data = {
            ...otherData,
            reporterHash,
            referenceNumber: this.generateReferenceNumber(),
        };
        if (assigned_officer_id && typeof assigned_officer_id === 'string' && assigned_officer_id.trim() !== '') {
            data.assigned_officer_id = assigned_officer_id;
        }
        const report = await this.prisma.crimeReport.create({
            data,
        });
        const accessLog = await this.accessLogsService.log({
            eventType: 'REPORT_CREATED',
            description: `Report ${report.referenceNumber} created by ${user?.userId || 'unknown'}`,
            userId: user?.userId || 'system',
            reportId: report.id,
        });
        (async () => {
            try {
                const reportData = `${report.title}${report.description}${report.incident_time}`;
                const reportDataHash = crypto.createHash('sha256').update(reportData).digest('hex');
                await this.blockchainService.createReport(report.id, reporterHash, report.title, reportDataHash, true);
                if (accessLog) {
                    await this.blockchainService.createAuditEntry(accessLog.referenceNumber, report.id, 0, user?.userId || 'system', reportDataHash);
                }
            }
            catch (error) {
                console.error('Failed to register report or audit on blockchain:', error);
            }
        })();
        return report;
    }
    async findAll(user) {
        const where = {};
        if (user.type === 'user') {
            const reporterHash = await this.getReporterHash(user);
            where.reporterHash = reporterHash;
        }
        else if (user.type === 'officer') {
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
    async findOne(id, user) {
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
    async update(id, data, user) {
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
        (async () => {
            try {
                let actionType = 1;
                let details = `Updated report ${id}`;
                if (data.status) {
                    let blockchainStatus = 0;
                    const statusStr = data.status.toString();
                    if (statusStr === 'ACCEPTED') {
                        blockchainStatus = 1;
                    }
                    else if (statusStr === 'REJECTED') {
                        blockchainStatus = 2;
                    }
                    else if (statusStr === 'UNDER_REVIEW') {
                        blockchainStatus = 3;
                    }
                    else if (statusStr === 'ASSIGNED') {
                        blockchainStatus = 4;
                    }
                    await this.blockchainService.updateReportStatus(report.id, blockchainStatus, true);
                    actionType = 1;
                    details = `Status changed to ${statusStr}`;
                }
                const detailsHash = crypto.createHash('sha256').update(details).digest('hex');
                await this.blockchainService.createAuditEntry(accessLog.referenceNumber, report.id, actionType, user?.userId || 'system', detailsHash);
            }
            catch (error) {
                console.error('Failed to update report status or audit on blockchain:', error);
            }
        })();
        return report;
    }
    async assignOfficer(id, officerId, user) {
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
        (async () => {
            try {
                await this.blockchainService.updateReportStatus(updatedReport.id, 4, true);
                const details = `Assigned to ${assignedOfficerDisplay}`;
                const detailsHash = crypto.createHash('sha256').update(details).digest('hex');
                await this.blockchainService.createAuditEntry(accessLog.referenceNumber, updatedReport.id, 1, user?.userId || 'system', detailsHash);
            }
            catch (error) {
                console.error('Failed to update report status or audit on blockchain during assignment:', error);
            }
        })();
        return updatedReport;
    }
    async updateInvestigativeNotes(id, notes, user) {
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
        (async () => {
            try {
                const details = `Updated investigative notes`;
                const detailsHash = crypto.createHash('sha256').update(details).digest('hex');
                await this.blockchainService.createAuditEntry(accessLog.referenceNumber, id, 1, user?.userId || 'system', detailsHash);
            }
            catch (error) {
                console.error('Failed to log audit on blockchain for notes update:', error);
            }
        })();
        return report;
    }
    async updateStatus(id, status, user) {
        return this.update(id, { status }, user);
    }
    async remove(id, user) {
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
        (async () => {
            try {
                const details = `Removed report ${id}`;
            }
            catch (error) {
                console.error('Failed to log audit in DB for report removal:', error);
            }
        })();
        return report;
    }
    async getOfficerDisplayName(userId) {
        try {
            const officer = await this.officersService.findOne(userId);
            if (officer) {
                return `${officer.rank} ${officer.name}`;
            }
        }
        catch (error) {
            console.error(`Failed to fetch officer details for ${userId}:`, error);
        }
        return `Officer ${userId}`;
    }
};
exports.ReportsService = ReportsService;
exports.ReportsService = ReportsService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService,
        blockchain_service_1.BlockchainService,
        users_service_1.UsersService,
        access_logs_service_1.AccessLogsService,
        officers_service_1.OfficersService])
], ReportsService);
//# sourceMappingURL=reports.service.js.map