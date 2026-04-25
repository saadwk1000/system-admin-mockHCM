import { Injectable } from '@nestjs/common';
import { HttpService } from '@nestjs/axios';
import { BalancesService } from 'src/balances/balances.service';
import { firstValueFrom } from 'rxjs';
import { AxiosError } from 'axios';

interface HcmBalance {
  employeeId: number;
  locationId: number;
  balance: number;
}

@Injectable()
export class SyncService {
  constructor(
    private readonly httpService: HttpService,
    private readonly balancesService: BalancesService,
  ) {}

  async syncBalances() {
    try {
      const response = await firstValueFrom(
        this.httpService.get<HcmBalance[]>(
          'http://localhost:3000/hcm/batch-balances',
        ),
      );

      const balances = response.data;

      for (const b of balances) {
        await this.balancesService.upsertBalance(
          b.employeeId,
          b.locationId,
          b.balance,
        );
      }

      return {
        message: 'Sync completed',
        count: balances.length,
      };
    } catch (error) {
      if (error instanceof AxiosError) {
        console.error(error.message);
      } else {
        console.error(error);
      }
    }
  }
}
