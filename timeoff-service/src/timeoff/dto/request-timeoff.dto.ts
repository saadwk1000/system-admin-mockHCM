import { IsNumber, IsString, Min } from 'class-validator';

export class RequestTimeOffDto {
  @IsNumber()
  employeeId: number;

  @IsNumber()
  locationId: number;

  @IsNumber()
  @Min(1)
  days: number;

  @IsString()
  requestId: string;
}
