import { Status } from '@prisma/client';
export declare class CreateReportDto {
    reporterName?: string;
    reporterPhone?: string;
    reporterEmail?: string;
    category: string;
    title: string;
    description: string;
    location: string;
    latitude: string;
    longitude: string;
    incident_date: string | Date;
    incident_time: string;
    status?: Status;
}
