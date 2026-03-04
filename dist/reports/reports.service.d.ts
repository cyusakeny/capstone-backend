import { PrismaService } from '../prisma/prisma.service';
import { CrimeReport, Prisma } from '@prisma/client';
import { BlockchainService } from '../blockchain/blockchain.service';
import { UsersService } from '../users/users.service';
import { AccessLogsService } from '../access-logs/access-logs.service';
import { OfficersService } from '../officers/officers.service';
export declare class ReportsService {
    private prisma;
    private blockchainService;
    private usersService;
    private accessLogsService;
    private officersService;
    private generateReferenceNumber;
    constructor(prisma: PrismaService, blockchainService: BlockchainService, usersService: UsersService, accessLogsService: AccessLogsService, officersService: OfficersService);
    getReporterHash(user: any): Promise<string>;
    create(createDto: any, user: any): Promise<CrimeReport>;
    findAll(user: any): Promise<CrimeReport[]>;
    findOne(id: string, user: any): Promise<CrimeReport | null>;
    update(id: string, data: Prisma.CrimeReportUpdateInput, user: any): Promise<CrimeReport>;
    assignOfficer(id: string, officerId: string, user: any): Promise<CrimeReport>;
    updateInvestigativeNotes(id: string, notes: string, user: any): Promise<CrimeReport>;
    updateStatus(id: string, status: any, user: any): Promise<CrimeReport>;
    remove(id: string, user: any): Promise<CrimeReport>;
    private getOfficerDisplayName;
}
