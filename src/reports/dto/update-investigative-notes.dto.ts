import { IsString, IsNotEmpty } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class UpdateInvestigativeNotesDto {
    @ApiProperty({ example: 'Suspect identified in surveillance footage.' })
    @IsString()
    @IsNotEmpty()
    notes: string;
}
