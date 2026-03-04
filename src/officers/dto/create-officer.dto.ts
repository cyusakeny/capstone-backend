import { ApiProperty } from '@nestjs/swagger';
import { IsEmail, IsNotEmpty, IsString, IsEnum, MinLength } from 'class-validator';
import { Role } from '@prisma/client';

export class CreateOfficerDto {
    @ApiProperty({ example: 'Officer John Smith', description: 'The name of the officer' })
    @IsString()
    @IsNotEmpty()
    name: string;

    @ApiProperty({ example: 'john.smith@police.gov', description: 'The email of the officer' })
    @IsEmail()
    email: string;

    @ApiProperty({ example: 'officer123', description: 'The password of the officer', minLength: 6 })
    @IsString()
    @MinLength(6)
    password: string;

    @ApiProperty({ example: 'BADGE001', description: 'The badge number of the officer' })
    @IsString()
    @IsNotEmpty()
    badge_number: string;

    @ApiProperty({ example: 'Metropolitan Police', description: 'The department of the officer' })
    @IsString()
    @IsNotEmpty()
    department: string;

    @ApiProperty({ example: 'Sergeant', description: 'The rank of the officer' })
    @IsString()
    @IsNotEmpty()
    rank: string;

    @ApiProperty({ enum: Role, default: Role.OFFICER, description: 'The role of the officer' })
    @IsEnum(Role)
    role?: Role;
}
