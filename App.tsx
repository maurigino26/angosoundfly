
import React, { useState, useEffect } from 'react';
import { ViewType, SavedItem } from './types';
import { INITIAL_SAVED_ITEMS, Icons } from './constants';
import Sidebar from './components/Sidebar';
import Dashboard from './components/Dashboard';
import SavedItemsView from './components/SavedItemsView';
import AIPilotView from './components/AIPilotView';
import RoadmapView from './components/RoadmapView';

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<ViewType>(ViewType.DASHBOARD);
  const [savedItems, setSavedItems] = useState<SavedItem[]>(INITIAL_SAVED_ITEMS);

  const handleAddItem = (item: Omit<SavedItem, 'id' | 'timestamp'>) => {
    const newItem: SavedItem = {
      ...item,
      id: Date.now().toString(),
      timestamp: new Date().toISOString()
    };
    setSavedItems(prev => [newItem, ...prev]);
  };

  const renderView = () => {
    switch (currentView) {
      case ViewType.DASHBOARD:
        return <Dashboard stats={{ completionRate: 65, activeTasks: 12, totalNotes: savedItems.length, aiInteractions: 42 }} />;
      case ViewType.SAVED_ITEMS:
        return <SavedItemsView items={savedItems} />;
      case ViewType.AI_PILOT:
        return <AIPilotView onSaveIdea={(title, content) => handleAddItem({ title, content, category: 'creative' })} />;
      case ViewType.ROADMAP:
        return <RoadmapView />;
      default:
        return <Dashboard stats={{ completionRate: 65, activeTasks: 12, totalNotes: savedItems.length, aiInteractions: 42 }} />;
    }
  };

  return (
    <div className="flex h-screen bg-slate-950 text-slate-100 overflow-hidden">
      <Sidebar 
        currentView={currentView} 
        onViewChange={setCurrentView} 
      />
      <main className="flex-1 overflow-y-auto relative bg-[radial-gradient(circle_at_top_right,_var(--tw-gradient-stops))] from-indigo-950/20 via-slate-950 to-slate-950">
        <header className="sticky top-0 z-10 flex items-center justify-between px-8 py-4 bg-slate-950/80 backdrop-blur-md border-b border-slate-800">
          <div>
            <h1 className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-orange-400 to-amber-500">
              ANGOSOUNDFLY <span className="text-slate-500 font-light text-sm ml-2">v2.4.0</span>
            </h1>
          </div>
          <div className="flex items-center gap-4">
            <button className="p-2 hover:bg-slate-800 rounded-full transition-colors text-slate-400">
              <Icons.Search />
            </button>
            <div className="h-8 w-8 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 border border-indigo-400/30 flex items-center justify-center text-xs font-bold shadow-lg shadow-indigo-500/20">
              AF
            </div>
          </div>
        </header>
        <div className="p-8">
          {renderView()}
        </div>
      </main>
    </div>
  );
};

export default App;
