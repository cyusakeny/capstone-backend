import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { File } from '@prisma/client';
import * as fs from 'fs';
import * as path from 'path';

@Injectable()
export class FilesService {
    private readonly uploadPath = 'uploads';

    constructor(private prisma: PrismaService) {
        if (!fs.existsSync(this.uploadPath)) {
            fs.mkdirSync(this.uploadPath, { recursive: true });
        }
    }

    async saveFile(file: Express.Multer.File): Promise<File> {
        return this.prisma.file.create({
            data: {
                filename: file.filename,
                originalName: file.originalname,
                mimeType: file.mimetype,
                size: file.size,
                path: file.path,
            },
        });
    }

    async getFile(id: string): Promise<File> {
        const file = await this.prisma.file.findUnique({
            where: { id },
        });

        if (!file) {
            throw new NotFoundException('File not found');
        }

        return file;
    }

    getFileStream(filePath: string) {
        if (!fs.existsSync(filePath)) {
            throw new NotFoundException('File physical content not found');
        }
        return fs.createReadStream(filePath);
    }
}
