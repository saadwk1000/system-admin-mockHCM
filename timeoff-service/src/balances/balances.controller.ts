import { Controller, Get, Post, Param, Body } from '@nestjs/common';
import { BalancesService } from './balances.service';
import { CreateBalanceDto } from './dto/create-balance.dto';

@Controller('balances')
export class BalancesController {
  constructor(private readonly balancesService: BalancesService) {}

  @Get()
  getAllBalances() {
    return this.balancesService.findAll();
  }

  @Get(':employeeId/:locationId')
  getBalance(
    @Param('employeeId') employeeId: string,
    @Param('locationId') locationId: string,
  ) {
    return this.balancesService.findOne(Number(employeeId), Number(locationId));
  }

  @Post()
  createBalance(@Body() body: CreateBalanceDto) {
    return this.balancesService.create(body);
  }
}
