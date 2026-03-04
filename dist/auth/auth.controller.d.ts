import { AuthService } from './auth.service';
import { LoginDto } from './dto/login.dto';
import { CreateUserDto } from '../users/dto/create-user.dto';
import { CreateOfficerDto } from '../officers/dto/create-officer.dto';
import { UsersService } from '../users/users.service';
import { OfficersService } from '../officers/officers.service';
import { OfficerLoginDto } from './dto/officer-login.dto';
export declare class AuthController {
    private readonly authService;
    private readonly usersService;
    private readonly officersService;
    constructor(authService: AuthService, usersService: UsersService, officersService: OfficersService);
    login(loginDto: LoginDto): Promise<{
        access_token: string;
        user: {
            id: any;
            email: any;
            name: any;
            type: any;
            role: any;
        };
    }>;
    officerLogin(officerLoginDto: OfficerLoginDto): Promise<{
        access_token: string;
        user: {
            id: any;
            email: any;
            name: any;
            type: any;
            role: any;
        };
    }>;
    registerUser(createUserDto: CreateUserDto): Promise<{
        name: string;
        id: string;
        email: string;
        password: string;
        nid: string;
        dateOfBirth: Date;
        created_at: Date;
        updated_at: Date;
    }>;
    registerOfficer(createOfficerDto: CreateOfficerDto): Promise<{
        name: string;
        id: string;
        email: string;
        password: string;
        created_at: Date;
        updated_at: Date;
        badge_number: string;
        department: string;
        rank: string;
        role: import(".prisma/client").$Enums.Role;
    }>;
}
