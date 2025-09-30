
import React from 'react';
import type { ScheduleItem } from '../types';
import RealtimeStatus from '../components/RealtimeStatus';
import Timeline from '../components/Timeline';
import RouteSearch from '../components/RouteSearch';
import MapViewer from '../components/MapViewer';

interface MainPageProps {
  schedule: ScheduleItem[];
  onAddItem: () => void;
  onEditItem: (item: ScheduleItem) => void;
  onDeleteItem: (id: string) => void;
  onAddBatchItems: (items: Omit<ScheduleItem, 'id'>[]) => void;
  mapUrl: string;
}

const MainPage: React.FC<MainPageProps> = ({ 
  schedule, 
  onAddItem, 
  onEditItem, 
  onDeleteItem, 
  onAddBatchItems,
  mapUrl 
}) => {
  return (
    <div className="space-y-8">
      <RealtimeStatus schedule={schedule} />
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          <Timeline 
            schedule={schedule}
            onAddItem={onAddItem}
            onEditItem={onEditItem}
            onDeleteItem={onDeleteItem}
          />
        </div>
        
        <div className="space-y-8">
          <RouteSearch onAddRoute={onAddBatchItems} />
          {mapUrl && <MapViewer url={mapUrl} />}
        </div>
      </div>
    </div>
  );
};

export default MainPage;
