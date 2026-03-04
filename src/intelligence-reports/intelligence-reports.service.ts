import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateIntelligenceReportDto } from './dto/create-intelligence-report.dto';
import { UpdateIntelligenceReportDto } from './dto/update-intelligence-report.dto';

@Injectable()
export class IntelligenceReportsService {
    constructor(private prisma: PrismaService) { }

    async create(createDto: CreateIntelligenceReportDto) {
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

    async findAssignedToOfficer(officerId: string) {
        return this.prisma.intelligenceReport.findMany({
            where: { officerReceivingId: officerId },
            include: {
                report: true,
            },
        });
    }

    async findSubmittedByOfficer(officerId: string) {
        return this.prisma.intelligenceReport.findMany({
            where: { officerSubmittingId: officerId },
            include: {
                report: true,
            },
        });
    }

    async findOne(id: string) {
        return this.prisma.intelligenceReport.findUnique({
            where: { id },
            include: {
                report: true,
            },
        });
    }

    async update(id: string, updateDto: UpdateIntelligenceReportDto) {
        return this.prisma.intelligenceReport.update({
            where: { id },
            data: updateDto,
            include: {
                report: true,
            },
        });
    }

    async remove(id: string) {
        return this.prisma.intelligenceReport.delete({
            where: { id },
        });
    }
}
