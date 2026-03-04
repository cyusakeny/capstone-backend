import { IsString, IsNotEmpty } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class OfficerLoginDto {
    @ApiProperty({ example: 'B12345' })
    @IsString()
    @IsNotEmpty()
    badgeNumber: string;

    @ApiProperty({ example: 'password123' })
    @IsString()
    @IsNotEmpty()
    password: string;
}
