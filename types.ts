
export enum TransportType {
  TRAIN = 'TRAIN',
  BUS = 'BUS',
  WALK = 'WALK',
  EVENT = 'EVENT',
  FLIGHT = 'FLIGHT',
  CAR = 'CAR',
}

export interface ScheduleItem {
  id: string;
  type: TransportType;
  title: string;
  startTime: string; // ISO 8601 format
  endTime: string;   // ISO 8601 format
  startLocation: string;
  endLocation: string;
  details?: string; // e.g., platform, line name
}

export interface RouteOption {
    departureTime: string;
    arrivalTime: string;
    lineName: string;
    startStation: string;
    endStation: string;
    platform?: string;
}

export type Page = 'main' | 'addEdit' | 'settings';
