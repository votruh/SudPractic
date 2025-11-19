import React from 'react';
import { Scale, BarChart3, List, Calendar } from 'lucide-react';

interface NavigationProps {
  activeTab: 'dashboard' | 'cases' | 'timeline';
  setActiveTab: (tab: 'dashboard' | 'cases' | 'timeline') => void;
}

export const Navigation: React.FC<NavigationProps> = ({ activeTab, setActiveTab }) => {
  const tabs = [
    { id: 'dashboard', label: 'Сводка', icon: BarChart3 },
    { id: 'cases', label: 'Реестр дел', icon: List },
    { id: 'timeline', label: 'Хронология', icon: Calendar },
  ];

  return (
    <nav className="bg-slate-900 text-white shadow-lg sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center">
            <div className="flex-shrink-0 flex items-center gap-2">
              <Scale className="h-8 w-8 text-blue-400" />
              <span className="font-bold text-lg tracking-tight">LegalMonitor <span className="text-blue-400">RF</span></span>
            </div>
            <div className="hidden md:block">
              <div className="ml-10 flex items-baseline space-x-4">
                {tabs.map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id as any)}
                    className={`flex items-center gap-2 px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                      activeTab === tab.id
                        ? 'bg-slate-800 text-white border-b-2 border-blue-400'
                        : 'text-slate-300 hover:bg-slate-700 hover:text-white'
                    }`}
                  >
                    <tab.icon className="h-4 w-4" />
                    {tab.label}
                  </button>
                ))}
              </div>
            </div>
          </div>
          <div className="hidden md:block text-xs text-slate-400">
            Обзор судебной практики по земельным спорам
          </div>
        </div>
      </div>
      {/* Mobile menu could go here */}
      <div className="md:hidden border-t border-slate-700 flex justify-around p-2">
         {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`flex flex-col items-center p-2 text-xs ${activeTab === tab.id ? 'text-blue-400' : 'text-slate-400'}`}
            >
              <tab.icon className="h-5 w-5 mb-1" />
              {tab.label}
            </button>
         ))}
      </div>
    </nav>
  );
};