import React from 'react';
import { cases, legalPrinciples } from '../constants';
import { StatsCard } from './StatsCard';
import { Gavel, Scale, BookOpen, CheckCircle2, FileText, Clock, Map, Route, History } from 'lucide-react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell
} from 'recharts';
import { CourtLevel } from '../types';

const ICON_MAP: Record<string, React.ElementType> = {
  FileText,
  Clock,
  Map,
  Route,
  History
};

export const Dashboard: React.FC = () => {
  const totalCases = cases.length;
  const supremeCases = cases.filter(c => c.courtLevel === CourtLevel.Supreme).length;
  const winRate = "100%"; // Based on the document, all outcomes favor citizens

  const dataByLevel = [
    { name: 'ВС РФ', count: supremeCases, fill: '#3b82f6' },
    { name: 'Кассация', count: cases.filter(c => c.courtLevel === CourtLevel.Cassation).length, fill: '#6366f1' },
    { name: 'Апелляция', count: cases.filter(c => c.courtLevel === CourtLevel.Appeal).length, fill: '#8b5cf6' },
  ];

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        <StatsCard
          title="Всего дел"
          value={totalCases}
          subtitle="Проанализировано из документа"
          icon={Gavel}
          color="bg-blue-600"
        />
        <StatsCard
          title="В пользу граждан"
          value={winRate}
          subtitle="Включая отмены актов против граждан"
          icon={CheckCircle2}
          color="bg-emerald-500"
        />
        <StatsCard
          title="Уровень ВС РФ"
          value={supremeCases}
          subtitle="Решений высшей инстанции"
          icon={Scale}
          color="bg-indigo-600"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Chart Section */}
        <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
          <h3 className="text-lg font-medium leading-6 text-slate-900 mb-4 flex items-center gap-2">
            <BarChart className="h-5 w-5 text-slate-400" />
            Распределение дел по инстанциям
          </h3>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={dataByLevel} layout="vertical" margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" horizontal={false} />
                <XAxis type="number" allowDecimals={false} />
                <YAxis dataKey="name" type="category" width={80} tick={{fontSize: 12}} />
                <Tooltip 
                    cursor={{fill: '#f1f5f9'}} 
                    contentStyle={{borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)'}} 
                />
                <Bar dataKey="count" radius={[0, 4, 4, 0]} barSize={32}>
                    {dataByLevel.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.fill} />
                    ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Key Principles Section */}
        <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 overflow-hidden">
          <h3 className="text-lg font-medium leading-6 text-slate-900 mb-4 flex items-center gap-2">
            <BookOpen className="h-5 w-5 text-slate-400" />
            Ключевые правовые позиции
          </h3>
          <div className="space-y-4 max-h-64 overflow-y-auto pr-2 custom-scrollbar">
            {legalPrinciples.map((principle, idx) => {
                const IconComponent = ICON_MAP[principle.icon] || FileText;
                return (
                    <div key={idx} className="flex gap-4 p-3 rounded-lg bg-slate-50 hover:bg-slate-100 transition-colors">
                        <div className="flex-shrink-0">
                            <div className="h-8 w-8 rounded-full bg-blue-100 flex items-center justify-center text-blue-600">
                                <IconComponent className="h-4 w-4" />
                            </div>
                        </div>
                        <div>
                            <h4 className="text-sm font-semibold text-slate-900">{principle.title}</h4>
                            <p className="text-xs text-slate-600 mt-1 leading-relaxed">{principle.description}</p>
                        </div>
                    </div>
                )
            })}
          </div>
        </div>
      </div>
    </div>
  );
};