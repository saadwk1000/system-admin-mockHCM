export type TimeOffStatus = 'PENDING' | 'APPROVED' | 'REJECTED';

export interface TimeOffRequest {
  id: string;
  employeeId: number;
  locationId: number;
  days: number;
  status: TimeOffStatus;
  createdAt: Date;
}
