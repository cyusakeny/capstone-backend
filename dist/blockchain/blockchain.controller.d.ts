import { BlockchainService } from './blockchain.service';
import { PrismaService } from '../prisma/prisma.service';
export declare class BlockchainController {
    private readonly blockchainService;
    private readonly prisma;
    constructor(blockchainService: BlockchainService, prisma: PrismaService);
    createUser(userId: string, nid: string, dob: string, firstName?: string, lastName?: string): Promise<any>;
    getUser(nid: string, dob: string): Promise<{
        userHash: any;
        userId: any;
        firstName: any;
        lastName: any;
        registeredAt: string;
        exists: any;
    } | null>;
    getUserByHash(hash: string): Promise<{
        userHash: any;
        userId: any;
        firstName: any;
        lastName: any;
        registeredAt: string;
        exists: any;
    } | null>;
    createReport(reportId: string, reporterHash: string, title: string, reportHash: string): Promise<any>;
    updateStatus(reportId: string, status: number): Promise<any>;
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
    getReportsByReporter(hash: string): Promise<any>;
    getReportsByTitle(title: string): Promise<any>;
    createEvidence(evidenceId: string, reportId: string, fileHash: string, fileType: string): Promise<any>;
    getEvidence(evidenceId: string): Promise<{
        evidenceId: any;
        reportId: any;
        fileHash: any;
        fileType: any;
        uploadedAt: string;
        exists: any;
    } | null>;
    getEvidenceByReport(reportId: string): Promise<any>;
    createAuditEntry(logId: string, reportId: string, actionType: number, userId: string, detailsHash: string): Promise<any>;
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
    getMyReports(req: any): Promise<any>;
    private getReporterHash;
}
