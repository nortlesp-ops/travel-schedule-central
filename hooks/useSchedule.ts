
import { useState, useEffect, useCallback } from 'react';
import type { ScheduleItem } from '../types';

export const useSchedule = () => {
  const [schedule, setSchedule] = useState<ScheduleItem[]>([]);

  useEffect(() => {
    try {
      const storedSchedule = localStorage.getItem('travelSchedule');
      if (storedSchedule) {
        const parsedSchedule = JSON.parse(storedSchedule);
        // Sort schedule on initial load
        parsedSchedule.sort((a: ScheduleItem, b: ScheduleItem) => new Date(a.startTime).getTime() - new Date(b.startTime).getTime());
        setSchedule(parsedSchedule);
      }
    } catch (error) {
      console.error("Failed to load or parse schedule from localStorage", error);
      setSchedule([]);
    }
  }, []);

  const saveSchedule = (newSchedule: ScheduleItem[]) => {
    try {
      // Always sort before saving
      newSchedule.sort((a, b) => new Date(a.startTime).getTime() - new Date(b.startTime).getTime());
      const scheduleString = JSON.stringify(newSchedule);
      localStorage.setItem('travelSchedule', scheduleString);
      setSchedule(newSchedule);
    } catch (error) {
      console.error("Failed to save schedule to localStorage", error);
    }
  };

  const addScheduleItem = useCallback((item: Omit<ScheduleItem, 'id'>) => {
    const newItem = { ...item, id: Date.now().toString() };
    saveSchedule([...schedule, newItem]);
  }, [schedule]);

  const updateScheduleItem = useCallback((updatedItem: ScheduleItem) => {
    const newSchedule = schedule.map(item => item.id === updatedItem.id ? updatedItem : item);
    saveSchedule(newSchedule);
  }, [schedule]);
  
  const deleteScheduleItem = useCallback((id: string) => {
    const newSchedule = schedule.filter(item => item.id !== id);
    saveSchedule(newSchedule);
  }, [schedule]);

  const addBatchScheduleItems = useCallback((items: Omit<ScheduleItem, 'id'>[]) => {
     const newItems = items.map(item => ({ ...item, id: Date.now().toString() + Math.random() }));
     saveSchedule([...schedule, ...newItems]);
  }, [schedule]);

  return { schedule, addScheduleItem, updateScheduleItem, deleteScheduleItem, addBatchScheduleItems };
};
