
import React, { useState, useCallback, useMemo } from 'react';
import { useSchedule } from './hooks/useSchedule';
import type { ScheduleItem, Page } from './types';
import MainPage from './pages/MainPage';
import AddEditEventPage from './pages/AddEditEventPage';
import SettingsPage from './pages/SettingsPage';
import { Header } from './components/Header';

const App: React.FC = () => {
  const [currentPage, setCurrentPage] = useState<Page>('main');
  const {
    schedule,
    addScheduleItem,
    updateScheduleItem,
    deleteScheduleItem,
    addBatchScheduleItems,
  } = useSchedule();
  
  const [editingItem, setEditingItem] = useState<ScheduleItem | null>(null);

  const [mapUrl, setMapUrl] = useState<string>(() => {
    return localStorage.getItem('googleMyMapUrl') || '';
  });

  const handleSaveMapUrl = (url: string) => {
    setMapUrl(url);
    localStorage.setItem('googleMyMapUrl', url);
    setCurrentPage('main');
  };

  const navigateTo = (page: Page) => {
    setEditingItem(null);
    setCurrentPage(page);
  };

  const handleEditItem = (item: ScheduleItem) => {
    setEditingItem(item);
    setCurrentPage('addEdit');
  };

  const handleAddItem = () => {
    setEditingItem(null);
    setCurrentPage('addEdit');
  };

  // FIX: Reworked save logic to correctly differentiate between adding and editing.
  // The previous implementation had a logic flaw where it couldn't correctly identify new items,
  // and it also caused a TypeScript error when calling `addScheduleItem`.
  const handleSaveItem = (item: ScheduleItem) => {
    if (editingItem) {
      updateScheduleItem(item);
    } else {
      // For new items, `addScheduleItem` generates the ID.
      // We must remove any temporary ID added by the form.
      const { id, ...newItemData } = item;
      addScheduleItem(newItemData);
    }
    setCurrentPage('main');
    setEditingItem(null);
  };
  
  const CurrentPage = useMemo(() => {
    switch (currentPage) {
      case 'settings':
        return <SettingsPage currentUrl={mapUrl} onSave={handleSaveMapUrl} />;
      case 'addEdit':
        return <AddEditEventPage itemToEdit={editingItem} onSave={handleSaveItem} onCancel={() => navigateTo('main')} />;
      case 'main':
      default:
        return <MainPage 
                  schedule={schedule}
                  onAddItem={handleAddItem}
                  onEditItem={handleEditItem}
                  onDeleteItem={deleteScheduleItem}
                  onAddBatchItems={addBatchScheduleItems}
                  mapUrl={mapUrl}
               />;
    }
  }, [currentPage, mapUrl, schedule, editingItem, handleSaveMapUrl, handleSaveItem, deleteScheduleItem, addBatchScheduleItems, handleEditItem, handleAddItem]);


  return (
    <div className="min-h-screen bg-gradient-to-br from-sky-900 via-slate-800 to-gray-900 text-white font-sans">
      <Header onNavigate={navigateTo} />
      <main className="p-4 sm:p-6 md:p-8">
        {CurrentPage}
      </main>
    </div>
  );
};

export default App;
