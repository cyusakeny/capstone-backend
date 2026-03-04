import { ApiProperty } from '@nestjs/swagger';
import { IsEmail, IsNotEmpty, IsString, IsDateString, MinLength } from 'class-validator';

export class CreateUserDto {
    @ApiProperty({ example: 'John Doe', description: 'The name of the user' })
    @IsString()
    @IsNotEmpty()
    name: string;

    @ApiProperty({ example: 'john.doe@example.com', description: 'The email of the user' })
    @IsEmail()
    email: string;

    @ApiProperty({ example: 'password123', description: 'The password of the user', minLength: 6 })
    @IsString()
    @MinLength(6)
    password: string;

    @ApiProperty({ example: '1234567890123456', description: 'The National ID of the user' })
    @IsString()
    @IsNotEmpty()
    nid: string;

    @ApiProperty({ example: '1990-01-01T00:00:00.000Z', description: 'The date of birth of the user' })
    @IsDateString()
    dateOfBirth: string | Date;
}
