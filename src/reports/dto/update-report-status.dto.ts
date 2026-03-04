import { IsEnum, IsNotEmpty } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';
import { Status } from '@prisma/client';

export class UpdateReportStatusDto {
    @ApiProperty({ enum: Status, example: 'ACCEPTED' })
    @IsEnum(Status)
    @IsNotEmpty()
    status: Status;
}
