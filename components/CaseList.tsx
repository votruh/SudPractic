import React, { useState, useMemo } from 'react';
import { cases } from '../constants';
import { Search, Filter, ChevronDown, ChevronUp, Gavel, Calendar, Users, FileText } from 'lucide-react';
import { CourtLevel, CaseData } from '../types';

export const CaseList: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterLevel, setFilterLevel] = useState<string>('All');
  const [expandedCaseId, setExpandedCaseId] = useState<number | null>(null);

  const filteredCases = useMemo(() => {
    return cases.filter(c => {
      const matchesSearch = c.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                            c.caseNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
                            c.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()));
      const matchesFilter = filterLevel === 'All' || c.courtLevel === filterLevel;
      return matchesSearch && matchesFilter;
    });
  }, [searchTerm, filterLevel]);

  const toggleExpand = (id: number) => {
    setExpandedCaseId(expandedCaseId === id ? null : id);
  };

  const getLevelBadgeColor = (level: CourtLevel) => {
    switch (level) {
      case CourtLevel.Supreme: return 'bg-indigo-100 text-indigo-800 border-indigo-200';
      case CourtLevel.Cassation: return 'bg-blue-100 text-blue-800 border-blue-200';
      case CourtLevel.Appeal: return 'bg-purple-100 text-purple-800 border-purple-200';
      default: return 'bg-slate-100 text-slate-800';
    }
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      {/* Controls */}
      <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-4 flex flex-col sm:flex-row gap-4 justify-between items-center sticky top-20 z-10">
        <div className="relative w-full sm:max-w-xs">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <Search className="h-4 w-4 text-slate-400" />
          </div>
          <input
            type="text"
            className="block w-full pl-10 pr-3 py-2 border border-slate-300 rounded-md leading-5 bg-white placeholder-slate-500 focus:outline-none focus:placeholder-slate-400 focus:ring-1 focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
            placeholder="Поиск по названию, номеру..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <div className="flex items-center gap-2 w-full sm:w-auto">
            <Filter className="h-4 w-4 text-slate-500" />
            <select
                className="block w-full sm:w-auto pl-3 pr-10 py-2 text-base border border-slate-300 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm rounded-md"
                value={filterLevel}
                onChange={(e) => setFilterLevel(e.target.value)}
            >
                <option value="All">Все инстанции</option>
                <option value={CourtLevel.Supreme}>ВС РФ</option>
                <option value={CourtLevel.Cassation}>Кассация</option>
                <option value={CourtLevel.Appeal}>Апелляция</option>
            </select>
        </div>
      </div>

      {/* List */}
      <div className="space-y-4">
        {filteredCases.length === 0 ? (
            <div className="text-center py-12 bg-white rounded-xl border border-dashed border-slate-300">
                <p className="text-slate-500">Дел не найдено</p>
            </div>
        ) : (
            filteredCases.map((c) => (
            <CaseCard 
                key={c.id} 
                data={c} 
                expanded={expandedCaseId === c.id} 
                onToggle={() => toggleExpand(c.id)}
                badgeColor={getLevelBadgeColor(c.courtLevel)}
            />
            ))
        )}
      </div>
    </div>
  );
};

interface CaseCardProps {
    data: CaseData;
    expanded: boolean;
    onToggle: () => void;
    badgeColor: string;
}

const CaseCard: React.FC<CaseCardProps> = ({ data, expanded, onToggle, badgeColor }) => {
    return (
        <div className={`bg-white rounded-xl shadow-sm border transition-all duration-200 ${expanded ? 'border-blue-300 shadow-md ring-1 ring-blue-100' : 'border-slate-200 hover:border-blue-200'}`}>
            <div 
                className="p-5 cursor-pointer"
                onClick={onToggle}
            >
                <div className="flex justify-between items-start gap-4">
                    <div className="flex-1">
                        <div className="flex flex-wrap items-center gap-2 mb-2">
                            <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${badgeColor}`}>
                                {data.courtLevel}
                            </span>
                            <span className="text-xs text-slate-500 flex items-center gap-1">
                                <Calendar className="h-3 w-3" />
                                {data.displayDate}
                            </span>
                        </div>
                        <h3 className="text-lg font-semibold text-slate-900 leading-snug group-hover:text-blue-600">
                            {data.title}
                        </h3>
                        <div className="text-sm text-slate-500 mt-1 font-mono">
                            {data.caseNumber}
                        </div>
                    </div>
                    <div className="text-slate-400">
                        {expanded ? <ChevronUp className="h-5 w-5" /> : <ChevronDown className="h-5 w-5" />}
                    </div>
                </div>
            </div>
            
            {expanded && (
                <div className="px-5 pb-5 pt-0 border-t border-slate-100 animate-in slide-in-from-top-2 duration-200">
                    <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="space-y-4">
                            <div>
                                <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-1 flex items-center gap-1">
                                    <Gavel className="h-3 w-3" /> Суд
                                </h4>
                                <p className="text-sm text-slate-900">{data.courtName}</p>
                            </div>
                            <div>
                                <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-1 flex items-center gap-1">
                                    <Users className="h-3 w-3" /> Стороны
                                </h4>
                                <p className="text-sm text-slate-900">{data.parties}</p>
                            </div>
                            <div>
                                <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-1 flex items-center gap-1">
                                    <FileText className="h-3 w-3" /> Фабула
                                </h4>
                                <p className="text-sm text-slate-700 leading-relaxed">{data.summary}</p>
                            </div>
                        </div>
                        <div className="bg-slate-50 rounded-lg p-4 border border-slate-100">
                            <h4 className="text-sm font-bold text-blue-800 mb-2">Ключевая правовая позиция:</h4>
                            <p className="text-sm text-slate-800 italic mb-4 leading-relaxed">
                                "{data.keyPoint}"
                            </p>
                            <div className="mb-4">
                                <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">Решение</h4>
                                <p className="text-sm font-medium text-emerald-700">{data.outcome}</p>
                            </div>
                            <div className="flex flex-wrap gap-2 mt-4">
                                {data.tags.map((tag, idx) => (
                                    <span key={idx} className="px-2 py-1 bg-white border border-slate-200 rounded-md text-xs text-slate-600">
                                        #{tag}
                                    </span>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};