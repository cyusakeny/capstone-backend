import { PrismaService } from '../prisma/prisma.service';
import { File } from '@prisma/client';
import * as fs from 'fs';
export declare class FilesService {
    private prisma;
    private readonly uploadPath;
    constructor(prisma: PrismaService);
    saveFile(file: Express.Multer.File): Promise<File>;
    getFile(id: string): Promise<File>;
    getFileStream(filePath: string): fs.ReadStream;
}
