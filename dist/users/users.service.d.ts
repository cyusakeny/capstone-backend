import { PrismaService } from '../prisma/prisma.service';
import { User, Prisma } from '@prisma/client';
import { BlockchainService } from '../blockchain/blockchain.service';
import { AccessLogsService } from '../access-logs/access-logs.service';
export declare class UsersService {
    private prisma;
    private blockchainService;
    private accessLogsService;
    constructor(prisma: PrismaService, blockchainService: BlockchainService, accessLogsService: AccessLogsService);
    create(data: Prisma.UserCreateInput): Promise<User>;
    findAll(): Promise<User[]>;
    findOne(id: string): Promise<User | null>;
    findByEmail(email: string): Promise<User | null>;
    update(id: string, data: Prisma.UserUpdateInput): Promise<User>;
    remove(id: string): Promise<User>;
}
