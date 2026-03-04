import { Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { UsersService } from '../users/users.service';
import { OfficersService } from '../officers/officers.service';
import * as bcrypt from 'bcrypt';

@Injectable()
export class AuthService {
    constructor(
        private usersService: UsersService,
        private officersService: OfficersService,
        private jwtService: JwtService,
    ) { }

    async validateUser(email: string, pass: string): Promise<any> {
        const user = await this.usersService.findByEmail(email);
        if (user && await bcrypt.compare(pass, user.password)) {
            const { password, ...result } = user;
            return { ...result, type: 'user' };
        }
        return null;
    }

    async validateOfficer(email: string, pass: string): Promise<any> {
        const officer = await this.officersService.findByEmail(email);
        if (officer && await bcrypt.compare(pass, officer.password)) {
            const { password, ...result } = officer;
            return { ...result, type: 'officer' };
        }
        return null;
    }

    async validateOfficerByBadge(badgeNumber: string, pass: string): Promise<any> {
        const officer = await this.officersService.findByBadgeNumber(badgeNumber);
        if (officer && await bcrypt.compare(pass, officer.password)) {
            const { password, ...result } = officer;
            return { ...result, type: 'officer' };
        }
        return null;
    }

    async login(user: any) {
        const payload = {
            email: user.email,
            sub: user.id,
            role: user.role || 'USER',
            type: user.type
        };
        return {
            access_token: this.jwtService.sign(payload),
            user: {
                id: user.id,
                email: user.email,
                name: user.name,
                type: user.type,
                role: user.role || 'USER'
            }
        };
    }
}
