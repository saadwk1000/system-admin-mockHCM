import { Injectable, OnModuleInit } from '@nestjs/common';

@Injectable()
export class HcmService implements OnModuleInit {
  private balances = [
    { employeeId: 1, locationId: 101, balance: 21 },
    { employeeId: 2, locationId: 102, balance: 19 },
    { employeeId: 3, locationId: 103, balance: 8 },
    { employeeId: 4, locationId: 104, balance: 13 },
    { employeeId: 5, locationId: 105, balance: 29 },
    { employeeId: 6, locationId: 106, balance: 14 },
  ];

  getBalance(employeeId: number, locationId: number) {
    return this.balances.find(
      (b) => b.employeeId === employeeId && b.locationId === locationId,
    );
  }

  updateBalance(employeeId: number, locationId: number, days: number) {
    const record = this.balances.find(
      (b) => b.employeeId === employeeId && b.locationId === locationId,
    );

    if (!record) {
      return { error: 'Employee balance record not found' };
    }

    if (record.balance < days) {
      return { error: 'Insufficient leave balance' };
    }

    record.balance = record.balance - days;

    return record;
  }

  getAllBalances(): {
    employeeId: number;
    locationId: number;
    balance: number;
  }[] {
    return [...this.balances];
  }

  onModuleInit() {
    this.simulateExternalBalanceChanges();
  }

  private simulateExternalBalanceChanges() {
    setInterval(() => {
      const randomIndex = Math.floor(Math.random() * this.balances.length);
      const randomBonus = Math.floor(Math.random() * 3) + 1;

      this.balances[randomIndex].balance += randomBonus;

      console.log(
        `HCM UPDATE → Employee ${this.balances[randomIndex].employeeId} received +${randomBonus} days. New balance: ${this.balances[randomIndex].balance}`,
      );
    }, 15000);
  }
}
