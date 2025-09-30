
import React from 'react';
// FIX: Changed `import type` to `import` because `TransportType` is an enum, which has a runtime value.
import { TransportType } from './types';
import { TrainIcon, BusIcon, WalkIcon, EventIcon, FlightIcon, CarIcon } from './components/icons/TransportIcons';

export const TRANSPORT_ICONS: Record<TransportType, React.FC<{ className?: string }>> = {
  [TransportType.TRAIN]: TrainIcon,
  [TransportType.BUS]: BusIcon,
  [TransportType.WALK]: WalkIcon,
  [TransportType.EVENT]: EventIcon,
  [TransportType.FLIGHT]: FlightIcon,
  [TransportType.CAR]: CarIcon,
};
