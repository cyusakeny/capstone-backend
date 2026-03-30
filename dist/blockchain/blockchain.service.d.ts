import { OnModuleInit } from '@nestjs/common';
export declare class BlockchainService implements OnModuleInit {
    private provider;
    private wallet;
    private crimeReportingContract;
    private readonly logger;
    onModuleInit(): void;
    private getUserHash;
    createUser(userId: string, nid: string, dob: string | Date, firstName?: string, lastName?: string, wait?: boolean): Promise<any>;
    getUser(nid: string, dob: string | Date): Promise<{
        userHash: any;
        userId: any;
        firstName: any;
        lastName: any;
        registeredAt: string;
        exists: any;
    } | null>;
    getUserByHash(userHash: string): Promise<{
        userHash: any;
        userId: any;
        firstName: any;
        lastName: any;
        registeredAt: string;
        exists: any;
    } | null>;
    createReport(reportId: string, reporterHash: string, title: string, reportDataHash: string, wait?: boolean): Promise<any>;
    updateReportStatus(reportId: string, newStatus: number, wait?: boolean): Promise<any>;
    getReport(reportId: string): Promise<{
        reportId: any;
        reporterHash: any;
        title: any;
        reportHash: any;
        status: string;
        createdAt: string;
        updatedAt: string;
        exists: any;
    } | null>;
    getReportsByReporter(reporterHash: string): Promise<any>;
    getReportsByTitle(title: string): Promise<any>;
    createEvidence(evidenceId: string, reportId: string, fileHash: string, fileType: string, wait?: boolean): Promise<any>;
    getEvidence(evidenceId: string): Promise<{
        evidenceId: any;
        reportId: any;
        fileHash: any;
        fileType: any;
        uploadedAt: string;
        exists: any;
    } | null>;
    getEvidenceByReport(reportId: string): Promise<any>;
    createAuditEntry(logId: string, reportId: string, actionType: number, userId: string, detailsHash: string, wait?: boolean): Promise<any>;
    private ensureReportExists;
    private handleTransaction;
    getAuditEntry(logId: string): Promise<{
        logId: any;
        reportId: any;
        reportTitle: any;
        actionType: string;
        performedByUserId: any;
        detailsHash: any;
        timestamp: string;
        exists: any;
    } | null>;
    getAuditEntriesByUser(userId: string): Promise<any>;
    getAuditEntriesByReport(reportId: string): Promise<any>;
    private formatReport;
    private formatEvidence;
    private formatAuditEntry;
    private formatUser;
}
