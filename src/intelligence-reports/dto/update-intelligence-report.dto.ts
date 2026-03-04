import { PartialType } from '@nestjs/swagger';
import { CreateIntelligenceReportDto } from './create-intelligence-report.dto';

export class UpdateIntelligenceReportDto extends PartialType(CreateIntelligenceReportDto) { }
