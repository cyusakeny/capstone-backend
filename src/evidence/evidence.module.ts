import { Module } from '@nestjs/common';
import { EvidenceController } from './evidence.controller';
import { EvidenceService } from './evidence.service';
import { BlockchainModule } from '../blockchain/blockchain.module';
import { OfficersModule } from '../officers/officers.module';

@Module({
  imports: [BlockchainModule, OfficersModule],
  controllers: [EvidenceController],
  providers: [EvidenceService]
})
export class EvidenceModule { }
