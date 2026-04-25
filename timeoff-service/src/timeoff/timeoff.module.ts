import { Module } from '@nestjs/common';
import { TimeoffService } from './timeoff.service';
import { TimeoffController } from './timeoff.controller';
import { BalancesModule } from '../balances/balances.module';
import { HttpModule } from '@nestjs/axios';

@Module({
  imports: [BalancesModule, HttpModule],
  controllers: [TimeoffController],
  providers: [TimeoffService],
})
export class TimeoffModule {}
