import React from 'react';
import { cases } from '../constants';
import { ArrowRight, Calendar } from 'lucide-react';

export const Timeline: React.FC = () => {
  // Sort cases by date descending
  const sortedCases = [...cases].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

  return (
    <div className="max-w-3xl mx-auto py-8 animate-in fade-in duration-500">
      <h2 className="text-2xl font-bold text-slate-900 mb-8 text-center">Хронология решений</h2>
      <div className="relative border-l-2 border-slate-200 ml-3 md:ml-6 space-y-8">
        {sortedCases.map((item, index) => (
          <div key={item.id} className="relative pl-8 md:pl-12">
            {/* Dot */}
            <div className="absolute -left-[9px] top-0 h-5 w-5 rounded-full bg-white border-4 border-blue-500"></div>
            
            <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200 hover:border-blue-300 transition-colors relative group">
                {/* Date Tag */}
                <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-slate-100 text-xs font-medium text-slate-600 mb-3">
                   <Calendar className="h-3 w-3" /> {item.displayDate}
                </span>

                <h3 className="text-lg font-bold text-slate-900 group-hover:text-blue-600 transition-colors">
                    {item.title}
                </h3>
                
                <div className="mt-2 flex items-center gap-2 text-sm text-slate-500">
                    <span className="font-medium text-slate-700">{item.courtLevel}</span>
                    <ArrowRight className="h-3 w-3 text-slate-300" />
                    <span>{item.caseNumber}</span>
                </div>

                <p className="mt-3 text-sm text-slate-600 line-clamp-3">
                    {item.keyPoint}
                </p>

                <div className="mt-4 pt-3 border-t border-slate-100 flex flex-wrap gap-2">
                    {item.tags.slice(0, 3).map(tag => (
                        <span key={tag} className="text-xs text-slate-400">#{tag}</span>
                    ))}
                </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};