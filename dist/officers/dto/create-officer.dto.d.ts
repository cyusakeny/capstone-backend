import { Role } from '@prisma/client';
export declare class CreateOfficerDto {
    name: string;
    email: string;
    password: string;
    badge_number: string;
    department: string;
    rank: string;
    role?: Role;
}
