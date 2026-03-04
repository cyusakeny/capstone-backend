export declare enum IntelligencePriority {
    ROUTINE = "ROUTINE",
    URGENT = "URGENT",
    HIGH = "HIGH"
}
export declare class CreateIntelligenceReportDto {
    reportId: string;
    title: string;
    description: string;
    priority?: IntelligencePriority;
    officerSubmittingId: string;
    officerSubmittingNames?: string;
    officerReceivingId: string;
    officerReceivingNames?: string;
}
