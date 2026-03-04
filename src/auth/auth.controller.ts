import { Controller, Post, Body, UnauthorizedException, ConflictException } from '@nestjs/common';
import { AuthService } from './auth.service';
import { LoginDto } from './dto/login.dto';
import { CreateUserDto } from '../users/dto/create-user.dto';
import { CreateOfficerDto } from '../officers/dto/create-officer.dto';
import { ApiTags, ApiOperation, ApiResponse } from '@nestjs/swagger';
import { UsersService } from '../users/users.service';
import { OfficersService } from '../officers/officers.service';

import { OfficerLoginDto } from './dto/officer-login.dto';

@ApiTags('auth')
@Controller('auth')
export class AuthController {
    constructor(
        private readonly authService: AuthService,
        private readonly usersService: UsersService,
        private readonly officersService: OfficersService,
    ) { }

    @Post('login')
    @ApiOperation({ summary: 'Login for users (Citizens)' })
    @ApiResponse({ status: 200, description: 'Return JWT token.' })
    @ApiResponse({ status: 401, description: 'Unauthorized.' })
    async login(@Body() loginDto: LoginDto) {
        const validatedUser = await this.authService.validateUser(loginDto.email, loginDto.password);
        if (!validatedUser) {
            throw new UnauthorizedException('Invalid credentials');
        }

        return this.authService.login(validatedUser);
    }

    @Post('login/officer')
    @ApiOperation({ summary: 'Login for officers using badge number' })
    @ApiResponse({ status: 200, description: 'Return JWT token.' })
    @ApiResponse({ status: 401, description: 'Unauthorized.' })
    async officerLogin(@Body() officerLoginDto: OfficerLoginDto) {
        const validatedOfficer = await this.authService.validateOfficerByBadge(
            officerLoginDto.badgeNumber,
            officerLoginDto.password,
        );

        if (!validatedOfficer) {
            throw new UnauthorizedException('Invalid badge number or password');
        }

        return this.authService.login(validatedOfficer);
    }

    @Post('register/user')
    @ApiOperation({ summary: 'Register a new user' })
    @ApiResponse({ status: 201, description: 'User registered.' })
    async registerUser(@Body() createUserDto: CreateUserDto) {
        const existing = await this.usersService.findByEmail(createUserDto.email);
        if (existing) {
            throw new ConflictException('Email already exists');
        }
        return this.usersService.create(createUserDto);
    }

    @Post('register/officer')
    @ApiOperation({ summary: 'Register a new officer' })
    @ApiResponse({ status: 201, description: 'Officer registered.' })
    async registerOfficer(@Body() createOfficerDto: CreateOfficerDto) {
        const existing = await this.officersService.findByEmail(createOfficerDto.email);
        if (existing) {
            throw new ConflictException('Email already exists');
        }
        return this.officersService.create(createOfficerDto);
    }
}
