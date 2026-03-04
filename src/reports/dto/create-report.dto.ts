import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsString, IsOptional, IsDateString, IsEnum } from 'class-validator';
import { Status } from '@prisma/client';

export class CreateReportDto {
    @ApiProperty({ example: 'John Doe', description: 'The name of the reporter', required: false })
    @IsString()
    @IsOptional()
    reporterName?: string;

    @ApiProperty({ example: '+1234567890', description: 'The phone number of the reporter', required: false })
    @IsString()
    @IsOptional()
    reporterPhone?: string;

    @ApiProperty({ example: 'reporter@example.com', description: 'The email of the reporter', required: false })
    @IsString()
    @IsOptional()
    reporterEmail?: string;


    @ApiProperty({ example: 'Theft', description: 'The category of the crime' })
    @IsString()
    @IsNotEmpty()
    category: string;

    @ApiProperty({ example: 'Robbery at Main St', description: 'The title of the report' })
    @IsString()
    @IsNotEmpty()
    title: string;

    @ApiProperty({ example: 'A detailed description of the incident...', description: 'The description of the report' })
    @IsString()
    @IsNotEmpty()
    description: string;

    @ApiProperty({ example: 'Main St, Downtown', description: 'The location of the incident' })
    @IsString()
    @IsNotEmpty()
    location: string;

    @ApiProperty({ example: '12.3456', description: 'The latitude of the location' })
    @IsString()
    @IsNotEmpty()
    latitude: string;

    @ApiProperty({ example: '65.4321', description: 'The longitude of the location' })
    @IsString()
    @IsNotEmpty()
    longitude: string;

    @ApiProperty({ example: '2023-10-01T10:00:00.000Z', description: 'The date of the incident' })
    @IsDateString()
    incident_date: string | Date;

    @ApiProperty({ example: '10:00 AM', description: 'The time of the incident' })
    @IsString()
    @IsNotEmpty()
    incident_time: string;

    @ApiProperty({ enum: Status, default: Status.SUBMITTED, description: 'The status of the report' })
    @IsEnum(Status)
    @IsOptional()
    status?: Status;
}
