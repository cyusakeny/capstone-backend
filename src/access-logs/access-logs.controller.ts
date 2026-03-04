import { Controller, Get, Param, Query } from '@nestjs/common';
import { AccessLogsService } from './access-logs.service';
import { ApiTags, ApiOperation } from '@nestjs/swagger';

@ApiTags('Access Logs')
@Controller('access-logs')
export class AccessLogsController {
    constructor(private readonly accessLogsService: AccessLogsService) { }

    @Get()
    @ApiOperation({ summary: 'Get all access logs' })
    async findAll() {
        return this.accessLogsService.findAll();
    }

    @Get('user/:userId')
    @ApiOperation({ summary: 'Get access logs by user ID' })
    async findByUserId(@Param('userId') userId: string) {
        return this.accessLogsService.findByUserId(userId);
    }

    @Get('report/:reportId')
    @ApiOperation({ summary: 'Get access logs by report ID' })
    async findByReportId(@Param('reportId') reportId: string) {
        return this.accessLogsService.findByReportId(reportId);
    }
}
