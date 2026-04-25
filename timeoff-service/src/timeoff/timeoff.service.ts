import {
  Injectable,
  BadRequestException,
  ServiceUnavailableException,
} from '@nestjs/common';
import { BalancesService } from '../balances/balances.service';
import { HttpService } from '@nestjs/axios';
import { firstValueFrom } from 'rxjs';
import { AxiosResponse } from 'axios';
import { TimeOffRequest } from './entities/timeoff-request.entity';

type HcmBalance = {
  employeeId: number;
  locationId: number;
  balance: number;
};

function getErrorMessage(error: unknown): string {
  if (error instanceof Error) {
    return error.message;
  }
  return String(error);
}

@Injectable()
export class TimeoffService {
  constructor(
    private readonly balancesService: BalancesService,
    private readonly httpService: HttpService,
  ) {}

  private requests: TimeOffRequest[] = [];
  private processedRequests = new Set<string>();

  requestTimeOff(
    employeeId: number,
    locationId: number,
    days: number,
    requestId: string,
  ) {
    if (!requestId) {
      throw new BadRequestException('requestId is required');
    }

    if (this.processedRequests.has(requestId)) {
      return { message: 'Duplicate request ignored', requestId };
    }

    this.processedRequests.add(requestId);

    const newRequest: TimeOffRequest = {
      id: requestId,
      employeeId,
      locationId,
      days,
      status: 'PENDING',
      createdAt: new Date(),
    };

    this.requests.push(newRequest);

    return {
      message: 'Request submitted for approval',
      request: newRequest,
    };
  }

  getPendingRequests() {
    return this.requests.filter((r) => r.status === 'PENDING');
  }

  async approveRequest(requestId: string) {
    if (!requestId) {
      throw new BadRequestException('requestId is required');
    }

    const request = this.requests.find((r) => r.id === requestId);

    if (!request) {
      throw new BadRequestException('Request not found');
    }

    let hcmBalance: HcmBalance;

    try {
      // 🔥 FIX: HCM SERVICE SHOULD BE PORT 3000 (NOT 3001)
      const response: AxiosResponse<HcmBalance> = await firstValueFrom(
        this.httpService.get(`http://localhost:3000/hcm/balance`, {
          params: {
            employeeId: request.employeeId,
            locationId: request.locationId,
          },
        }),
      );

      hcmBalance = response.data;
    } catch (error) {
      console.error('HCM ERROR:', getErrorMessage(error));
      throw new ServiceUnavailableException('HCM service not reachable');
    }

    if (!hcmBalance || typeof hcmBalance.balance !== 'number') {
      throw new BadRequestException('Invalid HCM response');
    }

    if (hcmBalance.balance < request.days) {
      throw new BadRequestException('Insufficient balance');
    }

    const success = await this.balancesService.deductBalance(
      request.employeeId,
      request.locationId,
      request.days,
    );

    if (!success) {
      throw new BadRequestException('DB balance deduction failed');
    }

    request.status = 'APPROVED';

    return {
      message: 'Request approved successfully',
      request,
    };
  }

  rejectRequest(requestId: string) {
    const request = this.requests.find((r) => r.id === requestId);

    if (!request) {
      throw new BadRequestException('Request not found');
    }

    request.status = 'REJECTED';

    return {
      message: 'Request rejected',
      request,
    };
  }

  async syncWithHcm() {
    try {
      const response = await firstValueFrom(
        this.httpService.get<HcmBalance[]>(
          `http://localhost:3000/hcm/batch-balances`,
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
        message: 'Sync successful',
        count: balances.length,
      };
    } catch (error) {
      console.error('SYNC ERROR:', getErrorMessage(error));
      throw new ServiceUnavailableException('Sync failed');
    }
  }
}
