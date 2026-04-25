import {
  BadRequestException,
  Controller,
  Get,
  NotFoundException,
  Query,
} from '@nestjs/common';
import { HcmService } from './hcm.service';

@Controller('hcm')
export class HcmController {
  constructor(private readonly hcmService: HcmService) {}

  @Get('balance')
  getBalance(
    @Query('employeeId') employeeId: string,
    @Query('locationId') locationId: string,
  ) {
    const empId = Number(employeeId);
    const locId = Number(locationId);

    if (!Number.isFinite(empId) || !Number.isFinite(locId)) {
      throw new BadRequestException('Invalid parameters');
    }

    const result = this.hcmService.getBalance(empId, locId);

    if (!result) {
      throw new NotFoundException('Balance not found');
    }

    return result;
  }

  @Get('balances')
  getAllBalances() {
    return this.hcmService.getAllBalances();
  }
}
