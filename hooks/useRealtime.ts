
import { useState, useEffect } from 'react';
import type { ScheduleItem } from '../types';

export const useRealtime = (schedule: ScheduleItem[]) => {
  const [now, setNow] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => {
      setNow(new Date());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const activeItemIndex = schedule.findIndex(item => {
    const startTime = new Date(item.startTime);
    const endTime = new Date(item.endTime);
    return now >= startTime && now <= endTime;
  });

  let progress = 0;
  if (activeItemIndex !== -1) {
    const activeItem = schedule[activeItemIndex];
    const startTime = new Date(activeItem.startTime).getTime();
    const endTime = new Date(activeItem.endTime).getTime();
    const currentTime = now.getTime();
    
    if (endTime > startTime) {
      progress = ((currentTime - startTime) / (endTime - startTime)) * 100;
    }
  }

  const nextItem = schedule.find(item => new Date(item.startTime) > now);

  return { now, activeItemIndex, progress, nextItem };
};
