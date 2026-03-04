import {
    Controller,
    Post,
    Get,
    Param,
    Res,
    UploadedFile,
    UseInterceptors,
    Header,
} from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { FilesService } from './files.service';
import { diskStorage } from 'multer';
import { randomUUID } from 'crypto';
import { extname } from 'path';
import { Response } from 'express';
import { ApiTags, ApiConsumes, ApiBody, ApiOperation } from '@nestjs/swagger';

@ApiTags('Files')
@Controller('files')
export class FilesController {
    constructor(private readonly filesService: FilesService) { }

    @Post('upload')
    @ApiOperation({ summary: 'Upload a file (Public)' })
    @UseInterceptors(
        FileInterceptor('file', {
            storage: diskStorage({
                destination: './uploads',
                filename: (req, file, cb) => {
                    const uniqueSuffix = randomUUID();
                    cb(null, `${uniqueSuffix}${extname(file.originalname)}`);
                },
            }),
        }),
    )
    @ApiConsumes('multipart/form-data')
    @ApiBody({
        schema: {
            type: 'object',
            properties: {
                file: {
                    type: 'string',
                    format: 'binary',
                },
            },
        },
    })
    async uploadFile(@UploadedFile() file: Express.Multer.File) {
        const savedFile = await this.filesService.saveFile(file);
        return savedFile;
    }

    @Get('view/:id')
    @ApiOperation({ summary: 'View/Stream a file by ID (Public)' })
    async viewFile(@Param('id') id: string, @Res() res: Response) {
        const file = await this.filesService.getFile(id);
        const stream = this.filesService.getFileStream(file.path);
        res.set({
            'Content-Type': file.mimeType,
            'Content-Disposition': `inline; filename="${file.originalName}"`,
        });
        stream.pipe(res);
    }

    @Get('download/:id')
    @ApiOperation({ summary: 'Download a file by ID (Public)' })
    async downloadFile(@Param('id') id: string, @Res() res: Response) {
        const file = await this.filesService.getFile(id);
        const stream = this.filesService.getFileStream(file.path);
        res.set({
            'Content-Type': file.mimeType,
            'Content-Disposition': `attachment; filename="${file.originalName}"`,
        });
        stream.pipe(res);
    }
}
