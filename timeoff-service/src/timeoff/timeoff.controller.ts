import {
  Body,
  Controller,
  Get,
  Post,
  BadRequestException,
} from '@nestjs/common';
import { TimeoffService } from './timeoff.service';
import { RequestTimeOffDto } from './dto/request-timeoff.dto';

@Controller('timeoff')
export class TimeoffController {
  constructor(private readonly timeoffService: TimeoffService) {}

  @Post('request')
  request(@Body() body: RequestTimeOffDto) {
    return this.timeoffService.requestTimeOff(
      body.employeeId,
      body.locationId,
      body.days,
      body.requestId,
    );
  }

  @Post('sync')
  sync() {
    return this.timeoffService.syncWithHcm();
  }

  @Get('manager/requests')
  getRequests() {
    return this.timeoffService.getPendingRequests();
  }

  @Post('manager/approve')
  approve(@Body() body: { requestId?: string }) {
    if (!body?.requestId) {
      throw new BadRequestException('requestId required');
    }
    return this.timeoffService.approveRequest(body.requestId);
  }

  @Post('manager/reject')
  reject(@Body() body: { requestId?: string }) {
    if (!body?.requestId) {
      throw new BadRequestException('requestId required');
    }
    return this.timeoffService.rejectRequest(body.requestId);
  }
}
