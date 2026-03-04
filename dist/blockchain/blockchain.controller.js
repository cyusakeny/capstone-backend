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
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.BlockchainController = void 0;
const common_1 = require("@nestjs/common");
const blockchain_service_1 = require("./blockchain.service");
const swagger_1 = require("@nestjs/swagger");
const jwt_auth_guard_1 = require("../auth/jwt-auth.guard");
const prisma_service_1 = require("../prisma/prisma.service");
const crypto = __importStar(require("crypto"));
let BlockchainController = class BlockchainController {
    blockchainService;
    prisma;
    constructor(blockchainService, prisma) {
        this.blockchainService = blockchainService;
        this.prisma = prisma;
    }
    async createUser(userId, nid, dob, firstName, lastName) {
        return await this.blockchainService.createUser(userId, nid, dob, firstName, lastName);
    }
    async getUser(nid, dob) {
        return await this.blockchainService.getUser(nid, dob);
    }
    async getUserByHash(hash) {
        return await this.blockchainService.getUserByHash(hash);
    }
    async createReport(reportId, reporterHash, title, reportHash) {
        return await this.blockchainService.createReport(reportId, reporterHash, title, reportHash);
    }
    async updateStatus(reportId, status) {
        return await this.blockchainService.updateReportStatus(reportId, status);
    }
    async getReport(reportId) {
        return await this.blockchainService.getReport(reportId);
    }
    async getReportsByReporter(hash) {
        return await this.blockchainService.getReportsByReporter(hash);
    }
    async getReportsByTitle(title) {
        return await this.blockchainService.getReportsByTitle(title);
    }
    async createEvidence(evidenceId, reportId, fileHash, fileType) {
        return await this.blockchainService.createEvidence(evidenceId, reportId, fileHash, fileType);
    }
    async getEvidence(evidenceId) {
        return await this.blockchainService.getEvidence(evidenceId);
    }
    async getEvidenceByReport(reportId) {
        return await this.blockchainService.getEvidenceByReport(reportId);
    }
    async createAuditEntry(logId, reportId, actionType, userId, detailsHash) {
        return await this.blockchainService.createAuditEntry(logId, reportId, actionType, userId, detailsHash);
    }
    async getAuditEntry(logId) {
        return await this.blockchainService.getAuditEntry(logId);
    }
    async getAuditEntriesByUser(userId) {
        return await this.blockchainService.getAuditEntriesByUser(userId);
    }
    async getAuditEntriesByReport(reportId) {
        return await this.blockchainService.getAuditEntriesByReport(reportId);
    }
    async getMyReports(req) {
        const reporterHash = await this.getReporterHash(req.user);
        return await this.blockchainService.getReportsByReporter(reporterHash);
    }
    async getReporterHash(user) {
        let reporterHash = 'anonymous';
        if (user && user.type === 'user') {
            const userDetails = await this.prisma.user.findUnique({
                where: { id: user.userId }
            });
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
};
exports.BlockchainController = BlockchainController;
__decorate([
    (0, common_1.Post)('user'),
    (0, swagger_1.ApiOperation)({ summary: 'Register a user on the blockchain' }),
    __param(0, (0, common_1.Body)('userId')),
    __param(1, (0, common_1.Body)('nid')),
    __param(2, (0, common_1.Body)('dob')),
    __param(3, (0, common_1.Body)('firstName')),
    __param(4, (0, common_1.Body)('lastName')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String, String, String, String]),
    __metadata("design:returntype", Promise)
], BlockchainController.prototype, "createUser", null);
__decorate([
    (0, common_1.Get)('user'),
    (0, swagger_1.ApiOperation)({ summary: 'Get user info from blockchain using nid and dob' }),
    __param(0, (0, common_1.Query)('nid')),
    __param(1, (0, common_1.Query)('dob')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String]),
    __metadata("design:returntype", Promise)
], BlockchainController.prototype, "getUser", null);
__decorate([
    (0, common_1.Get)('user/hash/:hash'),
    (0, swagger_1.ApiOperation)({ summary: 'Get user info from blockchain using hash' }),
    __param(0, (0, common_1.Param)('hash')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], BlockchainController.prototype, "getUserByHash", null);
__decorate([
    (0, common_1.Post)('report'),
    (0, swagger_1.ApiOperation)({ summary: 'Create a crime report on the blockchain' }),
    __param(0, (0, common_1.Body)('reportId')),
    __param(1, (0, common_1.Body)('reporterHash')),
    __param(2, (0, common_1.Body)('title')),
    __param(3, (0, common_1.Body)('reportHash')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String, String, String]),
    __metadata("design:returntype", Promise)
], BlockchainController.prototype, "createReport", null);
__decorate([
    (0, common_1.Post)('report/:id/status'),
    (0, swagger_1.ApiOperation)({ summary: 'Update report status on the blockchain' }),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Body)('status', common_1.ParseIntPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Number]),
    __metadata("design:returntype", Promise)
], BlockchainController.prototype, "updateStatus", null);
__decorate([
    (0, common_1.Get)('report/:id'),
    (0, swagger_1.ApiOperation)({ summary: 'Get report from blockchain' }),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], BlockchainController.prototype, "getReport", null);
__decorate([
    (0, common_1.Get)('reports/reporter/:hash'),
    (0, swagger_1.ApiOperation)({ summary: 'Get reports by reporter hash from blockchain' }),
    __param(0, (0, common_1.Param)('hash')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], BlockchainController.prototype, "getReportsByReporter", null);
__decorate([
    (0, common_1.Get)('reports/title'),
    (0, swagger_1.ApiOperation)({ summary: 'Get reports by title from blockchain' }),
    __param(0, (0, common_1.Query)('title')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], BlockchainController.prototype, "getReportsByTitle", null);
__decorate([
    (0, common_1.Post)('evidence'),
    (0, swagger_1.ApiOperation)({ summary: 'Add evidence to a report on the blockchain' }),
    __param(0, (0, common_1.Body)('evidenceId')),
    __param(1, (0, common_1.Body)('reportId')),
    __param(2, (0, common_1.Body)('fileHash')),
    __param(3, (0, common_1.Body)('fileType')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String, String, String]),
    __metadata("design:returntype", Promise)
], BlockchainController.prototype, "createEvidence", null);
__decorate([
    (0, common_1.Get)('evidence/:id'),
    (0, swagger_1.ApiOperation)({ summary: 'Get evidence from blockchain' }),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], BlockchainController.prototype, "getEvidence", null);
__decorate([
    (0, common_1.Get)('report/:id/evidence'),
    (0, swagger_1.ApiOperation)({ summary: 'Get evidence for a report from blockchain' }),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], BlockchainController.prototype, "getEvidenceByReport", null);
__decorate([
    (0, common_1.Post)('audit'),
    (0, swagger_1.ApiOperation)({ summary: 'Create an audit entry on the blockchain' }),
    __param(0, (0, common_1.Body)('logId')),
    __param(1, (0, common_1.Body)('reportId')),
    __param(2, (0, common_1.Body)('actionType', common_1.ParseIntPipe)),
    __param(3, (0, common_1.Body)('userId')),
    __param(4, (0, common_1.Body)('detailsHash')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String, Number, String, String]),
    __metadata("design:returntype", Promise)
], BlockchainController.prototype, "createAuditEntry", null);
__decorate([
    (0, common_1.Get)('audit/:id'),
    (0, swagger_1.ApiOperation)({ summary: 'Get audit entry from blockchain' }),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], BlockchainController.prototype, "getAuditEntry", null);
__decorate([
    (0, common_1.Get)('audit/user/:userId'),
    (0, swagger_1.ApiOperation)({ summary: 'Get audit entries by user from blockchain' }),
    __param(0, (0, common_1.Param)('userId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], BlockchainController.prototype, "getAuditEntriesByUser", null);
__decorate([
    (0, common_1.Get)('audit/report/:reportId'),
    (0, swagger_1.ApiOperation)({ summary: 'Get audit entries by report from blockchain' }),
    (0, swagger_1.ApiResponse)({ status: 200, description: 'Returns all audit entries for the report.' }),
    __param(0, (0, common_1.Param)('reportId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], BlockchainController.prototype, "getAuditEntriesByReport", null);
__decorate([
    (0, common_1.Get)('reports/me'),
    (0, swagger_1.ApiOperation)({ summary: 'Get current user\'s reports from blockchain' }),
    (0, swagger_1.ApiResponse)({ status: 200, description: 'Returns reports belonging to the current user.' }),
    __param(0, (0, common_1.Request)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], BlockchainController.prototype, "getMyReports", null);
exports.BlockchainController = BlockchainController = __decorate([
    (0, swagger_1.ApiTags)('Blockchain'),
    (0, swagger_1.ApiBearerAuth)(),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard),
    (0, common_1.Controller)('blockchain'),
    __metadata("design:paramtypes", [blockchain_service_1.BlockchainService,
        prisma_service_1.PrismaService])
], BlockchainController);
//# sourceMappingURL=blockchain.controller.js.map