import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Balance } from './balance.entity';

@Injectable()
export class BalancesService {
  constructor(
    @InjectRepository(Balance)
    private balanceRepository: Repository<Balance>,
  ) {}

  async findAll(): Promise<Balance[]> {
    return this.balanceRepository.find();
  }

  async findOne(
    employeeId: number,
    locationId: number,
  ): Promise<Balance | null> {
    return this.balanceRepository.findOne({
      where: { employeeId, locationId },
    });
  }

  async create(balanceData: Partial<Balance>): Promise<Balance> {
    const balance = this.balanceRepository.create(balanceData);
    return this.balanceRepository.save(balance);
  }

  async deductBalance(
    employeeId: number,
    locationId: number,
    days: number,
  ): Promise<boolean> {
    const record = await this.balanceRepository.findOne({
      where: { employeeId, locationId },
    });

    if (!record) return false;

    if (record.balance < days) return false; // 🔥 safety check added

    record.balance -= days;

    await this.balanceRepository.save(record);

    return true;
  }

  async upsertBalance(
    employeeId: number,
    locationId: number,
    balance: number,
  ): Promise<void> {
    const existing = await this.balanceRepository.findOne({
      where: { employeeId, locationId },
    });

    if (existing) {
      await this.balanceRepository.update(
        { employeeId, locationId },
        { balance },
      );
    } else {
      await this.balanceRepository.save({
        employeeId,
        locationId,
        balance,
      });
    }
  }
}
