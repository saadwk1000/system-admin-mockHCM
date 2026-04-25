import { Module } from '@nestjs/common';
import { HcmService } from './hcm/hcm.service';
import { HcmController } from './hcm/hcm.controller';

@Module({
  controllers: [HcmController],
  providers: [HcmService],
})
export class AppModule {}
