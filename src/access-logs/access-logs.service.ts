import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { AccessLog } from '@prisma/client';
import * as crypto from 'crypto';

@Injectable()
export class AccessLogsService {
    constructor(private prisma: PrismaService) { }

    private generateReferenceNumber(): string {
        const random = crypto.randomBytes(3).toString('hex').toUpperCase();
        return `log-${random}`;
    }

    async log(data: {
        eventType: string;
        description: string;
        userId: string;
        reportId?: string;
    }): Promise<AccessLog> {
        return this.prisma.accessLog.create({
            data: {
                ...data,
                referenceNumber: this.generateReferenceNumber(),
            },
        });
    }

    async findAll(): Promise<AccessLog[]> {
        return this.prisma.accessLog.findMany({
            orderBy: { timestamp: 'desc' },
        });
    }

    async findByUserId(userId: string): Promise<AccessLog[]> {
        return this.prisma.accessLog.findMany({
            where: { userId },
            orderBy: { timestamp: 'desc' },
        });
    }

    async findByReportId(reportId: string): Promise<AccessLog[]> {
        return this.prisma.accessLog.findMany({
            where: { reportId },
            orderBy: { timestamp: 'desc' },
        });
    }
}
