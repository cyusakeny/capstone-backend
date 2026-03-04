import { OfficersService } from './officers.service';
import { CreateOfficerDto } from './dto/create-officer.dto';
import { UpdateOfficerDto } from './dto/update-officer.dto';
import { Role } from '@prisma/client';
export declare class OfficersController {
    private readonly officersService;
    constructor(officersService: OfficersService);
    create(createOfficerDto: CreateOfficerDto): Promise<{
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
    findAll(): Promise<{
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
    }[]>;
    findByRole(role: Role): Promise<{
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
    }[]>;
    findOne(id: string): Promise<{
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
    } | null>;
    update(id: string, updateOfficerDto: UpdateOfficerDto): Promise<{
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
    remove(id: string): Promise<{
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
