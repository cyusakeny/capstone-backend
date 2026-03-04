import { Module } from '@nestjs/common';
import { IntelligenceReportsService } from './intelligence-reports.service';
import { IntelligenceReportsController } from './intelligence-reports.controller';
import { PrismaModule } from '../prisma/prisma.module';

@Module({
    imports: [PrismaModule],
    controllers: [IntelligenceReportsController],
    providers: [IntelligenceReportsService],
    exports: [IntelligenceReportsService],
})
export class IntelligenceReportsModule { }
