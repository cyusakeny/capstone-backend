import { AccessLogsService } from './access-logs.service';
export declare class AccessLogsController {
    private readonly accessLogsService;
    constructor(accessLogsService: AccessLogsService);
    findAll(): Promise<{
        reportId: string | null;
        timestamp: Date;
        userId: string;
        id: string;
        referenceNumber: string;
        eventType: string;
        description: string;
    }[]>;
    findByUserId(userId: string): Promise<{
        reportId: string | null;
        timestamp: Date;
        userId: string;
        id: string;
        referenceNumber: string;
        eventType: string;
        description: string;
    }[]>;
    findByReportId(reportId: string): Promise<{
        reportId: string | null;
        timestamp: Date;
        userId: string;
        id: string;
        referenceNumber: string;
        eventType: string;
        description: string;
    }[]>;
}
