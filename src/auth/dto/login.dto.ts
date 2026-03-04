import { ApiProperty } from '@nestjs/swagger';
import { IsEmail, IsNotEmpty, IsString, MinLength } from 'class-validator';

export class LoginDto {
    @ApiProperty({ example: 'user@example.com', description: 'The email of the user/officer' })
    @IsEmail()
    email: string;

    @ApiProperty({ example: 'password123', description: 'The password of the user/officer' })
    @IsString()
    @IsNotEmpty()
    @MinLength(6)
    password: string;
}
