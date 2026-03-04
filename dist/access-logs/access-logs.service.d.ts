import { PrismaService } from '../prisma/prisma.service';
import { AccessLog } from '@prisma/client';
export declare class AccessLogsService {
    private prisma;
    constructor(prisma: PrismaService);
    private generateReferenceNumber;
    log(data: {
        eventType: string;
        description: string;
        userId: string;
        reportId?: string;
    }): Promise<AccessLog>;
    findAll(): Promise<AccessLog[]>;
    findByUserId(userId: string): Promise<AccessLog[]>;
    findByReportId(reportId: string): Promise<AccessLog[]>;
}
