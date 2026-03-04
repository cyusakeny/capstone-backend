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
exports.EvidenceService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../prisma/prisma.service");
const blockchain_service_1 = require("../blockchain/blockchain.service");
const access_logs_service_1 = require("../access-logs/access-logs.service");
const officers_service_1 = require("../officers/officers.service");
const crypto = __importStar(require("crypto"));
const fs = __importStar(require("fs"));
let EvidenceService = class EvidenceService {
    prisma;
    blockchainService;
    accessLogsService;
    officersService;
    constructor(prisma, blockchainService, accessLogsService, officersService) {
        this.prisma = prisma;
        this.blockchainService = blockchainService;
        this.accessLogsService = accessLogsService;
        this.officersService = officersService;
    }
    async create(createEvidenceDto, user) {
        const report = await this.prisma.crimeReport.findUnique({
            where: { id: createEvidenceDto.reportId },
        });
        if (!report) {
            throw new common_1.NotFoundException(`CrimeReport with ID ${createEvidenceDto.reportId} not found`);
        }
        const file = await this.prisma.file.findUnique({
            where: { id: createEvidenceDto.fileId },
        });
        if (!file) {
            throw new common_1.NotFoundException(`File with ID ${createEvidenceDto.fileId} not found`);
        }
        const evidence = await this.prisma.evidence.create({
            data: createEvidenceDto,
            include: {
                report: true,
                file: true,
            },
        });
        try {
            const fileBuffer = fs.readFileSync(file.path);
            const fileHash = crypto.createHash('sha256').update(fileBuffer).digest('hex');
            await this.blockchainService.createEvidence(evidence.id, evidence.reportId, fileHash, file.mimeType);
        }
        catch (error) {
            console.error('Failed to add evidence on blockchain:', error);
        }
        const officerDisplay = user?.type === 'officer' ? await this.getOfficerDisplayName(user.userId) : `System (${user?.userId || 'unknown'})`;
        const accessLog = await this.accessLogsService.log({
            eventType: 'EVIDENCE_CREATED',
            description: `${officerDisplay} created evidence ${evidence.id} for report ${evidence.reportId}`,
            userId: user?.userId || 'system',
            reportId: evidence.reportId,
        });
        try {
            const details = `Added evidence ${evidence.id}`;
            const detailsHash = crypto.createHash('sha256').update(details).digest('hex');
            await this.blockchainService.createAuditEntry(accessLog.referenceNumber, evidence.reportId, 5, user?.userId || 'system', detailsHash);
        }
        catch (error) {
            console.error('Failed to log audit on blockchain for evidence creation:', error);
        }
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
    async findOne(id) {
        const evidence = await this.prisma.evidence.findUnique({
            where: { id },
            include: {
                report: true,
                file: true,
            },
        });
        if (!evidence) {
            throw new common_1.NotFoundException(`Evidence with ID ${id} not found`);
        }
        return evidence;
    }
    async findByReport(reportId) {
        return this.prisma.evidence.findMany({
            where: { reportId },
            include: {
                file: true,
            },
        });
    }
    async update(id, updateEvidenceDto, user) {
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
    async remove(id, user) {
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
exports.EvidenceService = EvidenceService;
exports.EvidenceService = EvidenceService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService,
        blockchain_service_1.BlockchainService,
        access_logs_service_1.AccessLogsService,
        officers_service_1.OfficersService])
], EvidenceService);
//# sourceMappingURL=evidence.service.js.map