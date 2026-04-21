import React, { useState, useEffect } from 'react';
import { X } from 'lucide-react';
import Header from './components/Header';
import EntryForm from './components/EntryForm';
import PassportCard from './components/PassportCard';
import TableView from './components/TableView';

function App() {
  const [entries, setEntries] = useState(() => {
    const saved = localStorage.getItem('tiramisu-entries');
    return saved ? JSON.parse(saved) : [];
  });
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [viewMode, setViewMode] = useState('gallery'); // 'gallery' | 'table'
  const [selectedEntry, setSelectedEntry] = useState(null);

  useEffect(() => {
    localStorage.setItem('tiramisu-entries', JSON.stringify(entries));
  }, [entries]);

  const addEntry = (entry) => {
    setEntries([entry, ...entries]);
    setIsFormOpen(false);
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
      <Header 
        onAddClick={() => setIsFormOpen(true)} 
        viewMode={viewMode}
        onViewModeChange={setViewMode}
      />
      
      {entries.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-32 text-tiramisu-cocoa/40 border-2 border-dashed border-tiramisu-cocoa/10 rounded-sm">
          <p className="text-xl font-serif italic mb-2">The passport is empty...</p>
          <p className="text-sm uppercase tracking-widest">Go find some tiramisu</p>
        </div>
      ) : (
        <>
          {viewMode === 'gallery' ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {entries.map(entry => (
                <PassportCard key={entry.id} entry={entry} />
              ))}
            </div>
          ) : (
            <TableView entries={entries} onEntryClick={setSelectedEntry} />
          )}
        </>
      )}

      {isFormOpen && (
        <EntryForm 
          onSubmit={addEntry} 
          onClose={() => setIsFormOpen(false)} 
        />
      )}

      {selectedEntry && (
        <div className="fixed inset-0 bg-tiramisu-cocoa/40 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="w-full max-w-lg relative">
            <button 
              onClick={() => setSelectedEntry(null)} 
              className="absolute -top-12 right-0 text-white hover:text-tiramisu-mascarpone transition-colors"
            >
              <X size={32} />
            </button>
            <PassportCard entry={selectedEntry} />
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
