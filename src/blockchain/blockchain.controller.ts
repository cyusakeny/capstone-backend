import { Controller, Get, Post, Body, Param, Query, ParseIntPipe, UseGuards, Request } from '@nestjs/common';
import { BlockchainService } from './blockchain.service';
import { ApiTags, ApiOperation, ApiResponse, ApiBearerAuth } from '@nestjs/swagger';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { PrismaService } from '../prisma/prisma.service';
import * as crypto from 'crypto';

@ApiTags('Blockchain')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
@Controller('blockchain')
export class BlockchainController {
    constructor(
        private readonly blockchainService: BlockchainService,
        private readonly prisma: PrismaService,
    ) { }

    @Post('user')
    @ApiOperation({ summary: 'Register a user on the blockchain' })
    async createUser(
        @Body('userId') userId: string,
        @Body('nid') nid: string,
        @Body('dob') dob: string,
        @Body('firstName') firstName?: string,
        @Body('lastName') lastName?: string,
    ) {
        return await this.blockchainService.createUser(userId, nid, dob, firstName, lastName);
    }

    @Get('user')
    @ApiOperation({ summary: 'Get user info from blockchain using nid and dob' })
    async getUser(@Query('nid') nid: string, @Query('dob') dob: string) {
        return await this.blockchainService.getUser(nid, dob);
    }

    @Get('user/hash/:hash')
    @ApiOperation({ summary: 'Get user info from blockchain using hash' })
    async getUserByHash(@Param('hash') hash: string) {
        return await this.blockchainService.getUserByHash(hash);
    }

    @Post('report')
    @ApiOperation({ summary: 'Create a crime report on the blockchain' })
    async createReport(
        @Body('reportId') reportId: string,
        @Body('reporterHash') reporterHash: string,
        @Body('title') title: string,
        @Body('reportHash') reportHash: string,
    ) {
        return await this.blockchainService.createReport(reportId, reporterHash, title, reportHash);
    }

    @Post('report/:id/status')
    @ApiOperation({ summary: 'Update report status on the blockchain' })
    async updateStatus(
        @Param('id') reportId: string,
        @Body('status', ParseIntPipe) status: number,
    ) {
        return await this.blockchainService.updateReportStatus(reportId, status);
    }

    @Get('report/:id')
    @ApiOperation({ summary: 'Get report from blockchain' })
    async getReport(@Param('id') reportId: string) {
        return await this.blockchainService.getReport(reportId);
    }

    @Get('reports/reporter/:hash')
    @ApiOperation({ summary: 'Get reports by reporter hash from blockchain' })
    async getReportsByReporter(@Param('hash') hash: string) {
        return await this.blockchainService.getReportsByReporter(hash);
    }

    @Get('reports/title')
    @ApiOperation({ summary: 'Get reports by title from blockchain' })
    async getReportsByTitle(@Query('title') title: string) {
        return await this.blockchainService.getReportsByTitle(title);
    }

    @Post('evidence')
    @ApiOperation({ summary: 'Add evidence to a report on the blockchain' })
    async createEvidence(
        @Body('evidenceId') evidenceId: string,
        @Body('reportId') reportId: string,
        @Body('fileHash') fileHash: string,
        @Body('fileType') fileType: string,
    ) {
        return await this.blockchainService.createEvidence(evidenceId, reportId, fileHash, fileType);
    }

    @Get('evidence/:id')
    @ApiOperation({ summary: 'Get evidence from blockchain' })
    async getEvidence(@Param('id') evidenceId: string) {
        return await this.blockchainService.getEvidence(evidenceId);
    }

    @Get('report/:id/evidence')
    @ApiOperation({ summary: 'Get evidence for a report from blockchain' })
    async getEvidenceByReport(@Param('id') reportId: string) {
        return await this.blockchainService.getEvidenceByReport(reportId);
    }

    @Post('audit')
    @ApiOperation({ summary: 'Create an audit entry on the blockchain' })
    async createAuditEntry(
        @Body('logId') logId: string,
        @Body('reportId') reportId: string,
        @Body('actionType', ParseIntPipe) actionType: number,
        @Body('userId') userId: string,
        @Body('detailsHash') detailsHash: string,
    ) {
        return await this.blockchainService.createAuditEntry(logId, reportId, actionType, userId, detailsHash);
    }

    @Get('audit/:id')
    @ApiOperation({ summary: 'Get audit entry from blockchain' })
    async getAuditEntry(@Param('id') logId: string) {
        return await this.blockchainService.getAuditEntry(logId);
    }

    @Get('audit/user/:userId')
    @ApiOperation({ summary: 'Get audit entries by user from blockchain' })
    async getAuditEntriesByUser(@Param('userId') userId: string) {
        return await this.blockchainService.getAuditEntriesByUser(userId);
    }

    @Get('audit/report/:reportId')
    @ApiOperation({ summary: 'Get audit entries by report from blockchain' })
    @ApiResponse({ status: 200, description: 'Returns all audit entries for the report.' })
    async getAuditEntriesByReport(@Param('reportId') reportId: string) {
        return await this.blockchainService.getAuditEntriesByReport(reportId);
    }

    @Get('reports/me')
    @ApiOperation({ summary: 'Get current user\'s reports from blockchain' })
    @ApiResponse({ status: 200, description: 'Returns reports belonging to the current user.' })
    async getMyReports(@Request() req) {
        const reporterHash = await this.getReporterHash(req.user);
        return await this.blockchainService.getReportsByReporter(reporterHash);
    }

    private async getReporterHash(user: any): Promise<string> {
        let reporterHash = 'anonymous';

        if (user && user.type === 'user') {
            const userDetails = await this.prisma.user.findUnique({
                where: { id: user.userId }
            });
            if (userDetails) {
                const combined = `${userDetails.nid}${userDetails.dateOfBirth.toISOString()}`;
                reporterHash = crypto.createHash('sha256').update(combined).digest('hex');
            }
        } else if (user && user.type === 'officer') {
            reporterHash = crypto.createHash('sha256').update(user.userId).digest('hex');
        }

        return reporterHash;
    }
}
