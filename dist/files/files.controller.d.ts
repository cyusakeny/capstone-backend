import { FilesService } from './files.service';
import { Response } from 'express';
export declare class FilesController {
    private readonly filesService;
    constructor(filesService: FilesService);
    uploadFile(file: Express.Multer.File): Promise<{
        id: string;
        created_at: Date;
        updated_at: Date;
        filename: string;
        originalName: string;
        mimeType: string;
        size: number;
        path: string;
    }>;
    viewFile(id: string, res: Response): Promise<void>;
    downloadFile(id: string, res: Response): Promise<void>;
}
