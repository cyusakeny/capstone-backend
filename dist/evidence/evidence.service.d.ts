import { PrismaService } from '../prisma/prisma.service';
import { CreateEvidenceDto } from './dto/create-evidence.dto';
import { UpdateEvidenceDto } from './dto/update-evidence.dto';
import { BlockchainService } from '../blockchain/blockchain.service';
import { AccessLogsService } from '../access-logs/access-logs.service';
import { OfficersService } from '../officers/officers.service';
export declare class EvidenceService {
    private prisma;
    private blockchainService;
    private accessLogsService;
    private officersService;
    constructor(prisma: PrismaService, blockchainService: BlockchainService, accessLogsService: AccessLogsService, officersService: OfficersService);
    create(createEvidenceDto: CreateEvidenceDto, user: any): Promise<{
        file: {
            id: string;
            created_at: Date;
            updated_at: Date;
            filename: string;
            originalName: string;
            mimeType: string;
            size: number;
            path: string;
        };
        report: {
            reporterHash: string;
            title: string;
            status: import(".prisma/client").$Enums.Status;
            id: string;
            referenceNumber: string;
            description: string;
            created_at: Date;
            updated_at: Date;
            reporterName: string | null;
            reporterPhone: string | null;
            reporterEmail: string | null;
            category: string;
            location: string;
            latitude: string;
            longitude: string;
            incident_date: Date;
            incident_time: string;
            investigativeNotes: string | null;
            assigned_officer_id: string | null;
        };
    } & {
        reportId: string;
        id: string;
        description: string | null;
        created_at: Date;
        updated_at: Date;
        fileId: string;
    }>;
    findAll(): Promise<({
        file: {
            id: string;
            created_at: Date;
            updated_at: Date;
            filename: string;
            originalName: string;
            mimeType: string;
            size: number;
            path: string;
        };
        report: {
            reporterHash: string;
            title: string;
            status: import(".prisma/client").$Enums.Status;
            id: string;
            referenceNumber: string;
            description: string;
            created_at: Date;
            updated_at: Date;
            reporterName: string | null;
            reporterPhone: string | null;
            reporterEmail: string | null;
            category: string;
            location: string;
            latitude: string;
            longitude: string;
            incident_date: Date;
            incident_time: string;
            investigativeNotes: string | null;
            assigned_officer_id: string | null;
        };
    } & {
        reportId: string;
        id: string;
        description: string | null;
        created_at: Date;
        updated_at: Date;
        fileId: string;
    })[]>;
    findOne(id: string): Promise<{
        file: {
            id: string;
            created_at: Date;
            updated_at: Date;
            filename: string;
            originalName: string;
            mimeType: string;
            size: number;
            path: string;
        };
        report: {
            reporterHash: string;
            title: string;
            status: import(".prisma/client").$Enums.Status;
            id: string;
            referenceNumber: string;
            description: string;
            created_at: Date;
            updated_at: Date;
            reporterName: string | null;
            reporterPhone: string | null;
            reporterEmail: string | null;
            category: string;
            location: string;
            latitude: string;
            longitude: string;
            incident_date: Date;
            incident_time: string;
            investigativeNotes: string | null;
            assigned_officer_id: string | null;
        };
    } & {
        reportId: string;
        id: string;
        description: string | null;
        created_at: Date;
        updated_at: Date;
        fileId: string;
    }>;
    findByReport(reportId: string): Promise<({
        file: {
            id: string;
            created_at: Date;
            updated_at: Date;
            filename: string;
            originalName: string;
            mimeType: string;
            size: number;
            path: string;
        };
    } & {
        reportId: string;
        id: string;
        description: string | null;
        created_at: Date;
        updated_at: Date;
        fileId: string;
    })[]>;
    update(id: string, updateEvidenceDto: UpdateEvidenceDto, user: any): Promise<{
        file: {
            id: string;
            created_at: Date;
            updated_at: Date;
            filename: string;
            originalName: string;
            mimeType: string;
            size: number;
            path: string;
        };
        report: {
            reporterHash: string;
            title: string;
            status: import(".prisma/client").$Enums.Status;
            id: string;
            referenceNumber: string;
            description: string;
            created_at: Date;
            updated_at: Date;
            reporterName: string | null;
            reporterPhone: string | null;
            reporterEmail: string | null;
            category: string;
            location: string;
            latitude: string;
            longitude: string;
            incident_date: Date;
            incident_time: string;
            investigativeNotes: string | null;
            assigned_officer_id: string | null;
        };
    } & {
        reportId: string;
        id: string;
        description: string | null;
        created_at: Date;
        updated_at: Date;
        fileId: string;
    }>;
    remove(id: string, user: any): Promise<{
        reportId: string;
        id: string;
        description: string | null;
        created_at: Date;
        updated_at: Date;
        fileId: string;
    }>;
    private getOfficerDisplayName;
}
