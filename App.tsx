import React, { useState } from 'react';
import { Navigation } from './components/Navigation';
import { Dashboard } from './components/Dashboard';
import { CaseList } from './components/CaseList';
import { Timeline } from './components/Timeline';

function App() {
  const [activeTab, setActiveTab] = useState<'dashboard' | 'cases' | 'timeline'>('dashboard');

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-900">
      <Navigation activeTab={activeTab} setActiveTab={setActiveTab} />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {activeTab === 'dashboard' && <Dashboard />}
        {activeTab === 'cases' && <CaseList />}
        {activeTab === 'timeline' && <Timeline />}
      </main>

      <footer className="bg-white border-t border-slate-200 mt-auto py-6">
        <div className="max-w-7xl mx-auto px-4 text-center text-slate-400 text-sm">
          <p>&copy; 2025 Судебная аналитика. Все данные взяты из предоставленного обзора практики.</p>
        </div>
      </footer>
    </div>
  );
}

export default App;