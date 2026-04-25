import { Module } from '@nestjs/common';
import { SyncService } from './sync.service';
import { SyncController } from './sync.controller';
import { HttpModule } from '@nestjs/axios';
import { BalancesModule } from 'src/balances/balances.module';

@Module({
  imports: [HttpModule, BalancesModule],
  controllers: [SyncController],
  providers: [SyncService],
})
export class SyncModule {}
