
import React from 'react';
import type { ScheduleItem } from '../types';
import TimelineItem from './TimelineItem';
import { useRealtime } from '../hooks/useRealtime';
import { PlusIcon } from './icons/UiIcons';

interface TimelineProps {
  schedule: ScheduleItem[];
  onAddItem: () => void;
  onEditItem: (item: ScheduleItem) => void;
  onDeleteItem: (id: string) => void;
}

const Timeline: React.FC<TimelineProps> = ({ schedule, onAddItem, onEditItem, onDeleteItem }) => {
  const { activeItemIndex } = useRealtime(schedule);

  return (
    <div className="bg-slate-800/50 border border-slate-700 p-6 rounded-2xl shadow-lg">
      <div className="flex justify-between items-center mb-6">
        <h3 className="text-2xl font-bold text-slate-100">Schedule Timeline</h3>
        <button 
          onClick={onAddItem} 
          className="flex items-center gap-2 px-4 py-2 bg-cyan-600 hover:bg-cyan-500 rounded-md font-semibold transition"
        >
          <PlusIcon className="w-5 h-5" />
          Add Item
        </button>
      </div>

      {schedule.length > 0 ? (
        <div className="relative pl-8 border-l-2 border-slate-600">
          {schedule.map((item, index) => (
            <TimelineItem
              key={item.id}
              item={item}
              isLast={index === schedule.length - 1}
              isActive={index === activeItemIndex}
              onEdit={() => onEditItem(item)}
              onDelete={() => onDeleteItem(item.id)}
            />
          ))}
        </div>
      ) : (
        <div className="text-center py-10">
          <p className="text-slate-400">Your schedule is empty.</p>
          <p className="text-slate-500 mt-2">Click "Add Item" or search for a route to get started.</p>
        </div>
      )}
    </div>
  );
};

export default Timeline;
