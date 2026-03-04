import { IsString, IsNotEmpty, IsEnum, IsOptional, IsUUID } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export enum IntelligencePriority {
    ROUTINE = 'ROUTINE',
    URGENT = 'URGENT',
    HIGH = 'HIGH',
}

export class CreateIntelligenceReportDto {
    @ApiProperty({ description: 'The ID of the associated crime report', example: 'uuid' })
    @IsUUID()
    @IsNotEmpty()
    reportId: string;

    @ApiProperty({ description: 'The title of the intelligence report', example: 'Suspect movement update' })
    @IsString()
    @IsNotEmpty()
    title: string;

    @ApiProperty({ description: 'Detailed description of the intelligence', example: 'Suspect was spotted at...' })
    @IsString()
    @IsNotEmpty()
    description: string;

    @ApiProperty({ enum: IntelligencePriority, default: IntelligencePriority.ROUTINE })
    @IsEnum(IntelligencePriority)
    @IsOptional()
    priority?: IntelligencePriority;

    @ApiProperty({ description: 'ID of the officer submitting the report' })
    @IsString()
    @IsNotEmpty()
    officerSubmittingId: string;

    @ApiProperty({ description: 'Name of the officer submitting the report', required: false })
    @IsString()
    @IsOptional()
    officerSubmittingNames?: string;

    @ApiProperty({ description: 'ID of the officer receiving the report' })
    @IsString()
    @IsNotEmpty()
    officerReceivingId: string;

    @ApiProperty({ description: 'Name of the officer receiving the report', required: false })
    @IsString()
    @IsOptional()
    officerReceivingNames?: string;
}
