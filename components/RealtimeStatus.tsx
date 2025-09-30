
import React from 'react';
import type { ScheduleItem } from '../types';
import { useRealtime } from '../hooks/useRealtime';
import { TRANSPORT_ICONS } from '../constants';
import { ClockIcon, ArrowRightIcon } from './icons/UiIcons';

interface RealtimeStatusProps {
  schedule: ScheduleItem[];
}

const RealtimeStatus: React.FC<RealtimeStatusProps> = ({ schedule }) => {
  const { activeItemIndex, progress, nextItem } = useRealtime(schedule);

  const activeItem = activeItemIndex !== -1 ? schedule[activeItemIndex] : null;

  if (!activeItem) {
    return (
      <div className="bg-slate-800/50 border border-slate-700 p-6 rounded-2xl shadow-lg text-center">
        <h2 className="text-2xl font-bold text-slate-300">No active event</h2>
        <p className="text-slate-400 mt-2">
          {nextItem ? `Next up: ${nextItem.title} at ${new Date(nextItem.startTime).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}` : 'Your schedule is complete or empty.'}
        </p>
      </div>
    );
  }

  const Icon = TRANSPORT_ICONS[activeItem.type];
  const formattedStartTime = new Date(activeItem.startTime).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  const formattedEndTime = new Date(activeItem.endTime).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

  return (
    <div className="bg-slate-800/50 border border-slate-700 p-6 rounded-2xl shadow-lg animate-pulse border-cyan-500/50 shadow-cyan-500/10">
      <div className="flex flex-col sm:flex-row gap-4 sm:items-center">
        <div className="flex-shrink-0">
          <Icon className="w-12 h-12 text-cyan-400" />
        </div>
        <div className="flex-grow">
          <h2 className="text-2xl font-bold text-cyan-300">{activeItem.title}</h2>
          <div className="flex items-center gap-4 text-slate-300 mt-1">
            <span>{activeItem.startLocation}</span>
            <ArrowRightIcon className="w-5 h-5" />
            <span>{activeItem.endLocation}</span>
          </div>
          {activeItem.details && <p className="text-sm text-slate-400 mt-1">{activeItem.details}</p>}
        </div>
        <div className="flex-shrink-0 text-right">
            <div className="flex items-center justify-end gap-2 font-mono text-lg">
                <ClockIcon className="w-5 h-5 text-slate-400" />
                <span>{formattedStartTime} - {formattedEndTime}</span>
            </div>
        </div>
      </div>
      
      <div className="mt-4">
        <div className="w-full bg-slate-700 rounded-full h-2.5">
          <div 
            className="bg-cyan-500 h-2.5 rounded-full transition-all duration-1000 ease-linear" 
            style={{ width: `${progress}%` }}
          ></div>
        </div>
      </div>

      {nextItem && (
        <div className="mt-4 pt-4 border-t border-slate-700 text-slate-400 text-sm">
            <strong>Next:</strong> {nextItem.title} ({new Date(nextItem.startTime).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })})
        </div>
      )}
    </div>
  );
};

export default RealtimeStatus;
