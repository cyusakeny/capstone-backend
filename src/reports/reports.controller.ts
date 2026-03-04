import { Controller, Get, Post, Body, Patch, Param, Delete, UseGuards, Request } from '@nestjs/common';
import { ReportsService } from './reports.service';
import { CreateReportDto } from './dto/create-report.dto';
import { UpdateReportDto } from './dto/update-report.dto';
import { AssignOfficerDto } from './dto/assign-officer.dto';
import { ApiTags, ApiOperation, ApiResponse, ApiParam, ApiBearerAuth } from '@nestjs/swagger';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { UpdateInvestigativeNotesDto } from './dto/update-investigative-notes.dto';
import { UpdateReportStatusDto } from './dto/update-report-status.dto';

@ApiTags('reports')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
@Controller('reports')
export class ReportsController {
    constructor(private readonly reportsService: ReportsService) { }

    @Post()
    @ApiOperation({ summary: 'Create a new crime report' })
    @ApiResponse({ status: 201, description: 'The report has been successfully created.' })
    create(@Body() createReportDto: CreateReportDto, @Request() req) {
        return this.reportsService.create(createReportDto, req.user);
    }

    @Get()
    @ApiOperation({ summary: 'Get all crime reports' })
    findAll(@Request() req) {
        return this.reportsService.findAll(req.user);
    }

    @Get(':id')
    @ApiOperation({ summary: 'Get a crime report by ID' })
    @ApiParam({ name: 'id', description: 'Report ID' })
    findOne(@Param('id') id: string, @Request() req) {
        return this.reportsService.findOne(id, req.user);
    }

    @Patch(':id')
    @ApiOperation({ summary: 'Update a crime report' })
    @ApiParam({ name: 'id', description: 'Report ID' })
    update(@Param('id') id: string, @Body() updateReportDto: UpdateReportDto, @Request() req) {
        return this.reportsService.update(id, updateReportDto, req.user);
    }

    @Patch(':id/assign')
    @ApiOperation({ summary: 'Assign an officer to a crime report' })
    @ApiParam({ name: 'id', description: 'Report ID' })
    assign(@Param('id') id: string, @Body() assignOfficerDto: AssignOfficerDto, @Request() req) {
        return this.reportsService.assignOfficer(id, assignOfficerDto.officerId, req.user);
    }

    @Patch(':id/notes')
    @ApiOperation({ summary: 'Add investigative notes to a crime report' })
    @ApiParam({ name: 'id', description: 'Report ID' })
    updateNotes(@Param('id') id: string, @Body() updateNotesDto: UpdateInvestigativeNotesDto, @Request() req) {
        return this.reportsService.updateInvestigativeNotes(id, updateNotesDto.notes, req.user);
    }

    @Patch(':id/status')
    @ApiOperation({ summary: 'Update the status of a crime report' })
    @ApiParam({ name: 'id', description: 'Report ID' })
    updateStatus(@Param('id') id: string, @Body() updateStatusDto: UpdateReportStatusDto, @Request() req) {
        return this.reportsService.updateStatus(id, updateStatusDto.status, req.user);
    }

    @Delete(':id')
    @ApiOperation({ summary: 'Delete a crime report' })
    @ApiParam({ name: 'id', description: 'Report ID' })
    remove(@Param('id') id: string, @Request() req) {
        return this.reportsService.remove(id, req.user);
    }
}
