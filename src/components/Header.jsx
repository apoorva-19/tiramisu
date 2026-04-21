import React from 'react';
import { Coffee, LayoutGrid, List } from 'lucide-react';

export default function Header({ onAddClick, viewMode, onViewModeChange }) {
  return (
    <header className="flex flex-col sm:flex-row justify-between items-center py-6 sm:py-12 mb-8 gap-6">
      <div className="flex items-center gap-3">
        <Coffee className="text-tiramisu-coffee" size={32} />
        <h1 className="text-3xl font-serif tracking-tight font-light">Tiramisu Passport</h1>
      </div>
      
      <div className="flex items-center gap-6">
        <div className="flex bg-tiramisu-cocoa/5 p-1 rounded-sm">
          <button
            onClick={() => onViewModeChange('gallery')}
            className={`p-2 rounded-sm transition-all ${viewMode === 'gallery' ? 'bg-white shadow-sm text-tiramisu-cocoa' : 'text-tiramisu-cocoa/40 hover:text-tiramisu-cocoa'}`}
            title="Gallery View"
          >
            <LayoutGrid size={18} />
          </button>
          <button
            onClick={() => onViewModeChange('table')}
            className={`p-2 rounded-sm transition-all ${viewMode === 'table' ? 'bg-white shadow-sm text-tiramisu-cocoa' : 'text-tiramisu-cocoa/40 hover:text-tiramisu-cocoa'}`}
            title="Table View"
          >
            <List size={18} />
          </button>
        </div>

        <button 
          onClick={onAddClick}
          className="px-6 py-2 border border-tiramisu-cocoa hover:bg-tiramisu-cocoa hover:text-white transition-colors duration-300 text-sm tracking-widest uppercase"
        >
          New Entry
        </button>
      </div>
    </header>
  );
}
