
import React from 'react';
import type { Page } from '../types';
import { SettingsIcon, MapIcon } from './icons/UiIcons';

interface HeaderProps {
  onNavigate: (page: Page) => void;
}

export const Header: React.FC<HeaderProps> = ({ onNavigate }) => {
  return (
    <header className="flex justify-between items-center p-4 sm:p-6 bg-slate-900/30 backdrop-blur-sm border-b border-slate-700 sticky top-0 z-10">
      <div className="flex items-center gap-3 cursor-pointer" onClick={() => onNavigate('main')}>
         <MapIcon className="w-8 h-8 text-cyan-400" />
         <h1 className="text-xl sm:text-2xl font-bold text-slate-100 tracking-wider">Travel Schedule Central</h1>
      </div>
      <nav>
        <button 
          onClick={() => onNavigate('settings')} 
          className="p-2 rounded-full hover:bg-slate-700 transition-colors"
          aria-label="Settings"
        >
          <SettingsIcon className="w-6 h-6 text-slate-300" />
        </button>
      </nav>
    </header>
  );
};
