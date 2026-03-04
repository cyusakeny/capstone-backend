import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { UsersModule } from './users/users.module';
import { OfficersModule } from './officers/officers.module';
import { ReportsModule } from './reports/reports.module';
import { AuthModule } from './auth/auth.module';
import { PrismaModule } from './prisma/prisma.module';
import { FilesModule } from './files/files.module';
import { EvidenceModule } from './evidence/evidence.module';
import { BlockchainModule } from './blockchain/blockchain.module';
import { AccessLogsModule } from './access-logs/access-logs.module';
import { IntelligenceReportsModule } from './intelligence-reports/intelligence-reports.module';

@Module({
  imports: [PrismaModule, UsersModule, OfficersModule, ReportsModule, AuthModule, FilesModule, EvidenceModule, BlockchainModule, AccessLogsModule, IntelligenceReportsModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule { }
