import { UsersService } from './users.service';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
export declare class UsersController {
    private readonly usersService;
    constructor(usersService: UsersService);
    create(createUserDto: CreateUserDto): Promise<{
        name: string;
        id: string;
        email: string;
        password: string;
        nid: string;
        dateOfBirth: Date;
        created_at: Date;
        updated_at: Date;
    }>;
    findAll(): Promise<{
        name: string;
        id: string;
        email: string;
        password: string;
        nid: string;
        dateOfBirth: Date;
        created_at: Date;
        updated_at: Date;
    }[]>;
    findOne(id: string): Promise<{
        name: string;
        id: string;
        email: string;
        password: string;
        nid: string;
        dateOfBirth: Date;
        created_at: Date;
        updated_at: Date;
    } | null>;
    update(id: string, updateUserDto: UpdateUserDto): Promise<{
        name: string;
        id: string;
        email: string;
        password: string;
        nid: string;
        dateOfBirth: Date;
        created_at: Date;
        updated_at: Date;
    }>;
    remove(id: string): Promise<{
        name: string;
        id: string;
        email: string;
        password: string;
        nid: string;
        dateOfBirth: Date;
        created_at: Date;
        updated_at: Date;
    }>;
}
