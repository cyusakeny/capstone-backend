import { Controller, Get, Post, Body, Patch, Param, Delete, UseGuards, Query } from '@nestjs/common';
import { OfficersService } from './officers.service';
import { CreateOfficerDto } from './dto/create-officer.dto';
import { UpdateOfficerDto } from './dto/update-officer.dto';
import { ApiTags, ApiOperation, ApiResponse, ApiParam, ApiBearerAuth, ApiQuery } from '@nestjs/swagger';
import { Role } from '@prisma/client';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';

@ApiTags('officers')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
@Controller('officers')
export class OfficersController {
    constructor(private readonly officersService: OfficersService) { }

    @Post()
    @ApiOperation({ summary: 'Create a new officer' })
    @ApiResponse({ status: 201, description: 'The officer has been successfully created.' })
    create(@Body() createOfficerDto: CreateOfficerDto) {
        return this.officersService.create(createOfficerDto);
    }

    @Get()
    @ApiOperation({ summary: 'Get all officers' })
    findAll() {
        return this.officersService.findAll();
    }

    @Get('role/:role')
    @ApiOperation({ summary: 'Get officers by role' })
    @ApiParam({ name: 'role', enum: Role, description: 'Officer role' })
    findByRole(@Param('role') role: Role) {
        return this.officersService.findByRole(role);
    }

    @Get(':id')
    @ApiOperation({ summary: 'Get an officer by ID' })
    @ApiParam({ name: 'id', description: 'Officer ID' })
    findOne(@Param('id') id: string) {
        return this.officersService.findOne(id);
    }

    @Patch(':id')
    @ApiOperation({ summary: 'Update an officer' })
    @ApiParam({ name: 'id', description: 'Officer ID' })
    update(@Param('id') id: string, @Body() updateOfficerDto: UpdateOfficerDto) {
        return this.officersService.update(id, updateOfficerDto);
    }

    @Delete(':id')
    @ApiOperation({ summary: 'Delete an officer' })
    @ApiParam({ name: 'id', description: 'Officer ID' })
    remove(@Param('id') id: string) {
        return this.officersService.remove(id);
    }
}
