import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsOptional, IsString, IsUUID } from 'class-validator';

export class CreateEvidenceDto {
    @ApiProperty({
        description: 'The UUID of the crime report the evidence belongs to',
        example: 'd290f1ee-6c54-4b01-90e6-d701748f0851',
    })
    @IsUUID()
    @IsNotEmpty()
    reportId: string;

    @ApiProperty({
        description: 'The UUID of the file uploaded as evidence',
        example: 'f47ac10b-58cc-4372-a567-0e02b2c3d479',
    })
    @IsUUID()
    @IsNotEmpty()
    fileId: string;

    @ApiProperty({
        description: 'Optional description of the evidence',
        example: 'Security camera footage showing the suspect',
        required: false,
    })
    @IsString()
    @IsOptional()
    description?: string;
}
