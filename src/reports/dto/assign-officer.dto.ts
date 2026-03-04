import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsString, IsUUID } from 'class-validator';

export class AssignOfficerDto {
    @ApiProperty({
        description: 'The UUID of the officer to assign to the report',
        example: 'd290f1ee-6c54-4b01-90e6-d701748f0851',
    })
    @IsUUID()
    @IsNotEmpty()
    officerId: string;
}
