import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { Officer, Prisma, Role } from '@prisma/client';
import * as bcrypt from 'bcrypt';

@Injectable()
export class OfficersService {
    constructor(private prisma: PrismaService) { }

    async create(data: Prisma.OfficerCreateInput): Promise<Officer> {
        const hashedPassword = await bcrypt.hash(data.password, 10);
        return this.prisma.officer.create({
            data: {
                ...data,
                password: hashedPassword,
            },
        });
    }

    async findAll(): Promise<Officer[]> {
        return this.prisma.officer.findMany();
    }

    async findByRole(role: Role): Promise<Officer[]> {
        return this.prisma.officer.findMany({
            where: { role },
        });
    }

    async findOne(id: string): Promise<Officer | null> {
        return this.prisma.officer.findUnique({
            where: { id },
        });
    }

    async findByEmail(email: string): Promise<Officer | null> {
        return this.prisma.officer.findUnique({
            where: { email },
        });
    }

    async findByBadgeNumber(badge_number: string): Promise<Officer | null> {
        return this.prisma.officer.findUnique({
            where: { badge_number },
        });
    }

    async update(id: string, data: Prisma.OfficerUpdateInput): Promise<Officer> {
        if (data.password && typeof data.password === 'string') {
            data.password = await bcrypt.hash(data.password, 10);
        }
        return this.prisma.officer.update({
            where: { id },
            data,
        });
    }

    async remove(id: string): Promise<Officer> {
        return this.prisma.officer.delete({
            where: { id },
        });
    }
}
