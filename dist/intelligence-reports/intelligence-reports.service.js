"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.IntelligenceReportsService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../prisma/prisma.service");
let IntelligenceReportsService = class IntelligenceReportsService {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    async create(createDto) {
        return this.prisma.intelligenceReport.create({
            data: createDto,
            include: {
                report: true,
            },
        });
    }
    async findAll() {
        return this.prisma.intelligenceReport.findMany({
            include: {
                report: true,
            },
        });
    }
    async findAssignedToOfficer(officerId) {
        return this.prisma.intelligenceReport.findMany({
            where: { officerReceivingId: officerId },
            include: {
                report: true,
            },
        });
    }
    async findSubmittedByOfficer(officerId) {
        return this.prisma.intelligenceReport.findMany({
            where: { officerSubmittingId: officerId },
            include: {
                report: true,
            },
        });
    }
    async findOne(id) {
        return this.prisma.intelligenceReport.findUnique({
            where: { id },
            include: {
                report: true,
            },
        });
    }
    async update(id, updateDto) {
        return this.prisma.intelligenceReport.update({
            where: { id },
            data: updateDto,
            include: {
                report: true,
            },
        });
    }
    async remove(id) {
        return this.prisma.intelligenceReport.delete({
            where: { id },
        });
    }
};
exports.IntelligenceReportsService = IntelligenceReportsService;
exports.IntelligenceReportsService = IntelligenceReportsService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], IntelligenceReportsService);
//# sourceMappingURL=intelligence-reports.service.js.map