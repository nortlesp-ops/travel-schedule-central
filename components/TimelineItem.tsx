
import React from 'react';
import type { ScheduleItem } from '../types';
import { TRANSPORT_ICONS } from '../constants';
import { PencilIcon, TrashIcon, ArrowRightIcon } from './icons/UiIcons';

interface TimelineItemProps {
  item: ScheduleItem;
  isLast: boolean;
  isActive: boolean;
  onEdit: () => void;
  onDelete: () => void;
}

const TimelineItem: React.FC<TimelineItemProps> = ({ item, isLast, isActive, onEdit, onDelete }) => {
  const Icon = TRANSPORT_ICONS[item.type];
  const formattedStartTime = new Date(item.startTime).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  const formattedEndTime = new Date(item.endTime).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  
  const activeClasses = isActive 
    ? 'border-cyan-500/80 shadow-lg shadow-cyan-500/20 animate-pulse' 
    : 'border-slate-700 hover:border-slate-500';

  return (
    <div className={`relative mb-8 ${isLast ? '' : ''}`}>
      {/* Icon on the timeline axis */}
      <div className="absolute -left-[42px] top-1.5 flex items-center justify-center bg-slate-800 rounded-full">
        <span className={`flex h-10 w-10 items-center justify-center rounded-full ring-4 ${isActive ? 'bg-cyan-900 ring-cyan-500' : 'bg-slate-700 ring-slate-600'}`}>
          <Icon className={`h-6 w-6 ${isActive ? 'text-cyan-300' : 'text-slate-300'}`} />
        </span>
      </div>
      
      {/* Card */}
      <div className={`ml-4 p-4 bg-slate-800 rounded-lg border transition-all duration-300 ${activeClasses}`}>
        <div className="flex justify-between items-start">
          <div>
            <p className="font-mono text-sm text-slate-400">{formattedStartTime} - {formattedEndTime}</p>
            <h4 className="font-bold text-lg text-slate-100">{item.title}</h4>
          </div>
          <div className="flex items-center space-x-2">
            <button onClick={onEdit} className="p-1.5 rounded-md hover:bg-slate-700 transition-colors"><PencilIcon className="w-4 h-4 text-slate-400" /></button>
            <button onClick={onDelete} className="p-1.5 rounded-md hover:bg-red-900/50 transition-colors"><TrashIcon className="w-4 h-4 text-red-400" /></button>
          </div>
        </div>
        <div className="flex items-center gap-2 text-slate-300 mt-2 text-sm">
          <span>{item.startLocation}</span>
          <ArrowRightIcon className="w-4 h-4 flex-shrink-0" />
          <span>{item.endLocation}</span>
        </div>
        {item.details && <p className="text-xs text-slate-400 mt-2 bg-slate-700/50 px-2 py-1 rounded">{item.details}</p>}
      </div>
    </div>
  );
};

export default TimelineItem;
