import { PrismaService } from '../prisma/prisma.service';
import { Officer, Prisma, Role } from '@prisma/client';
export declare class OfficersService {
    private prisma;
    constructor(prisma: PrismaService);
    create(data: Prisma.OfficerCreateInput): Promise<Officer>;
    findAll(): Promise<Officer[]>;
    findByRole(role: Role): Promise<Officer[]>;
    findOne(id: string): Promise<Officer | null>;
    findByEmail(email: string): Promise<Officer | null>;
    findByBadgeNumber(badge_number: string): Promise<Officer | null>;
    update(id: string, data: Prisma.OfficerUpdateInput): Promise<Officer>;
    remove(id: string): Promise<Officer>;
}
