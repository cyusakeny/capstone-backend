import { EvidenceService } from './evidence.service';
import { CreateEvidenceDto } from './dto/create-evidence.dto';
import { UpdateEvidenceDto } from './dto/update-evidence.dto';
export declare class EvidenceController {
    private readonly evidenceService;
    constructor(evidenceService: EvidenceService);
    create(createEvidenceDto: CreateEvidenceDto, req: any): Promise<{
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
    update(id: string, updateEvidenceDto: UpdateEvidenceDto, req: any): Promise<{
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
    remove(id: string, req: any): Promise<{
        reportId: string;
        id: string;
        description: string | null;
        created_at: Date;
        updated_at: Date;
        fileId: string;
    }>;
}
