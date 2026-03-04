import { Controller, Get, Post, Body, Patch, Param, Delete, UseGuards, Request } from '@nestjs/common';
import { IntelligenceReportsService } from './intelligence-reports.service';
import { CreateIntelligenceReportDto } from './dto/create-intelligence-report.dto';
import { UpdateIntelligenceReportDto } from './dto/update-intelligence-report.dto';
import { ApiTags, ApiOperation, ApiResponse, ApiBearerAuth } from '@nestjs/swagger';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';

@ApiTags('intelligence-reports')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
@Controller('intelligence-reports')
export class IntelligenceReportsController {
    constructor(private readonly intelligenceReportsService: IntelligenceReportsService) { }

    @Post()
    @ApiOperation({ summary: 'Create a new intelligence report' })
    @ApiResponse({ status: 201, description: 'The intelligence report has been successfully created.' })
    create(@Body() createDto: CreateIntelligenceReportDto) {
        return this.intelligenceReportsService.create(createDto);
    }

    @Get()
    @ApiOperation({ summary: 'Get all intelligence reports' })
    findAll() {
        return this.intelligenceReportsService.findAll();
    }

    @Get('assigned')
    @ApiOperation({ summary: 'Get intelligence reports assigned to the current officer' })
    findAssigned(@Request() req) {
        return this.intelligenceReportsService.findAssignedToOfficer(req.user.userId);
    }

    @Get('submitted')
    @ApiOperation({ summary: 'Get intelligence reports submitted by the current officer' })
    findSubmitted(@Request() req) {
        return this.intelligenceReportsService.findSubmittedByOfficer(req.user.userId);
    }

    @Get(':id')
    @ApiOperation({ summary: 'Get an intelligence report by ID' })
    findOne(@Param('id') id: string) {
        return this.intelligenceReportsService.findOne(id);
    }

    @Patch(':id')
    @ApiOperation({ summary: 'Update an intelligence report' })
    update(@Param('id') id: string, @Body() updateDto: UpdateIntelligenceReportDto) {
        return this.intelligenceReportsService.update(id, updateDto);
    }

    @Delete(':id')
    @ApiOperation({ summary: 'Delete an intelligence report' })
    remove(@Param('id') id: string) {
        return this.intelligenceReportsService.remove(id);
    }
}
