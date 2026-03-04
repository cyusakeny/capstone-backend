import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { User, Prisma } from '@prisma/client';
import * as bcrypt from 'bcrypt';
import { BlockchainService } from '../blockchain/blockchain.service';
import { AccessLogsService } from '../access-logs/access-logs.service';

@Injectable()
export class UsersService {
    constructor(
        private prisma: PrismaService,
        private blockchainService: BlockchainService,
        private accessLogsService: AccessLogsService,
    ) { }

    async create(data: Prisma.UserCreateInput): Promise<User> {
        const hashedPassword = await bcrypt.hash(data.password, 10);
        const user = await this.prisma.user.create({
            data: {
                ...data,
                password: hashedPassword,
            },
        });

        // Register user on blockchain
        try {
            await this.blockchainService.createUser(
                user.id,
                user.nid,
                user.dateOfBirth,
                user.name.split(' ')[0] || '',
                user.name.split(' ').slice(1).join(' ') || ''
            );
        } catch (error) {
            // We log the error but don't fail the user creation in DB
            // In a production app, we might want to handle this differently (e.g., job queue)
            console.error('Failed to register user on blockchain:', error);
        }

        return user;
    }

    async findAll(): Promise<User[]> {
        return this.prisma.user.findMany();
    }

    async findOne(id: string): Promise<User | null> {
        return this.prisma.user.findUnique({
            where: { id },
        });
    }

    async findByEmail(email: string): Promise<User | null> {
        return this.prisma.user.findUnique({
            where: { email },
        });
    }

    async update(id: string, data: Prisma.UserUpdateInput): Promise<User> {
        if (data.password && typeof data.password === 'string') {
            data.password = await bcrypt.hash(data.password, 10);
        }
        const user = await this.prisma.user.update({
            where: { id },
            data,
        });

        await this.accessLogsService.log({
            eventType: 'USER_UPDATED',
            description: `User profile updated for user ${id}`,
            userId: id,
        });

        return user;
    }

    async remove(id: string): Promise<User> {
        const user = await this.prisma.user.delete({
            where: { id },
        });

        await this.accessLogsService.log({
            eventType: 'USER_REMOVED',
            description: `User ${id} removed from system`,
            userId: id,
        });

        return user;
    }
}
