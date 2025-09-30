
import React from 'react';
import type { RouteOption } from '../types';
import { TrainIcon } from './icons/TransportIcons';
import { PlusIcon, ArrowRightIcon } from './icons/UiIcons';

interface RouteResultItemProps {
  route: RouteOption;
  onAdd: () => void;
}

const RouteResultItem: React.FC<RouteResultItemProps> = ({ route, onAdd }) => {
  const formattedStartTime = new Date(route.departureTime).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  const formattedEndTime = new Date(route.arrivalTime).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

  return (
    <div className="bg-slate-700/50 p-3 rounded-lg border border-slate-600 flex items-center gap-4 transition-all hover:bg-slate-700">
      <div className="flex-shrink-0">
        <TrainIcon className="w-8 h-8 text-cyan-400" />
      </div>
      <div className="flex-grow">
        <p className="font-bold text-slate-100">{route.lineName}</p>
        <div className="flex items-center gap-2 text-xs text-slate-300">
            <span>{route.startStation}</span>
            <ArrowRightIcon className="w-3 h-3"/>
            <span>{route.endStation}</span>
        </div>
        <p className="text-xs text-slate-400 font-mono">{formattedStartTime} - {formattedEndTime}</p>
      </div>
      <button 
        onClick={onAdd}
        className="p-2 bg-cyan-700 hover:bg-cyan-600 rounded-full transition-colors"
        aria-label="Add route to schedule"
      >
        <PlusIcon className="w-5 h-5" />
      </button>
    </div>
  );
};

export default RouteResultItem;
