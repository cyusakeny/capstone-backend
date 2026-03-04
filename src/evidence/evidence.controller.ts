import { Controller, Get, Post, Body, Patch, Param, Delete, UseGuards, Request } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiBearerAuth } from '@nestjs/swagger';
import { EvidenceService } from './evidence.service';
import { CreateEvidenceDto } from './dto/create-evidence.dto';
import { UpdateEvidenceDto } from './dto/update-evidence.dto';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';

@ApiTags('evidence')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
@Controller('evidence')
export class EvidenceController {
    constructor(private readonly evidenceService: EvidenceService) { }

    @Post()
    @ApiOperation({ summary: 'Create a new evidence entry' })
    @ApiResponse({ status: 201, description: 'The evidence has been successfully created.' })
    @ApiResponse({ status: 404, description: 'Report or File not found.' })
    create(@Body() createEvidenceDto: CreateEvidenceDto, @Request() req) {
        return this.evidenceService.create(createEvidenceDto, req.user);
    }

    @Get()
    @ApiOperation({ summary: 'Get all evidence entries' })
    @ApiResponse({ status: 200, description: 'Returns all evidence.' })
    findAll() {
        return this.evidenceService.findAll();
    }

    @Get(':id')
    @ApiOperation({ summary: 'Get a specific evidence entry by ID' })
    @ApiResponse({ status: 200, description: 'Returns the evidence entry.' })
    @ApiResponse({ status: 404, description: 'Evidence not found.' })
    findOne(@Param('id') id: string) {
        return this.evidenceService.findOne(id);
    }

    @Get('report/:reportId')
    @ApiOperation({ summary: 'Get all evidence entries for a specific report' })
    @ApiResponse({ status: 200, description: 'Returns all evidence for the report.' })
    findByReport(@Param('reportId') reportId: string) {
        return this.evidenceService.findByReport(reportId);
    }

    @Patch(':id')
    @ApiOperation({ summary: 'Update an evidence entry' })
    @ApiResponse({ status: 200, description: 'The evidence has been successfully updated.' })
    @ApiResponse({ status: 404, description: 'Evidence not found.' })
    update(@Param('id') id: string, @Body() updateEvidenceDto: UpdateEvidenceDto, @Request() req) {
        return this.evidenceService.update(id, updateEvidenceDto, req.user);
    }

    @Delete(':id')
    @ApiOperation({ summary: 'Delete an evidence entry' })
    @ApiResponse({ status: 200, description: 'The evidence has been successfully deleted.' })
    @ApiResponse({ status: 404, description: 'Evidence not found.' })
    remove(@Param('id') id: string, @Request() req) {
        return this.evidenceService.remove(id, req.user);
    }
}
