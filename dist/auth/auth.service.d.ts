import { JwtService } from '@nestjs/jwt';
import { UsersService } from '../users/users.service';
import { OfficersService } from '../officers/officers.service';
export declare class AuthService {
    private usersService;
    private officersService;
    private jwtService;
    constructor(usersService: UsersService, officersService: OfficersService, jwtService: JwtService);
    validateUser(email: string, pass: string): Promise<any>;
    validateOfficer(email: string, pass: string): Promise<any>;
    validateOfficerByBadge(badgeNumber: string, pass: string): Promise<any>;
    login(user: any): Promise<{
        access_token: string;
        user: {
            id: any;
            email: any;
            name: any;
            type: any;
            role: any;
        };
    }>;
}
