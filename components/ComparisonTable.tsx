'use client';

import { DiseaseMatch } from '@/lib/types';
import { formatScore } from '@/lib/utils';

interface ComparisonTableProps {
  matches: DiseaseMatch[];
}

export function ComparisonTable({ matches }: ComparisonTableProps) {
  return (
    <div>
      <p className="text-xs text-slate-500 mb-3 italic">
        Comparison of the top three model matches. Scores and symptoms are dataset-derived. Not clinical information.
      </p>
      <div className="overflow-x-auto rounded-xl border border-slate-200">
        <table className="w-full text-sm" aria-label="Disease match comparison">
          <thead>
            <tr className="bg-slate-50 border-b border-slate-200">
              <th className="px-4 py-3 text-left font-semibold text-slate-700">Disease</th>
              <th className="px-4 py-3 text-right font-semibold text-slate-700">Model Score</th>
              <th className="px-4 py-3 text-left font-semibold text-slate-700 hidden sm:table-cell">Matched Symptoms</th>
              <th className="px-4 py-3 text-left font-semibold text-slate-700 hidden md:table-cell">Top Contributing</th>
              <th className="px-4 py-3 text-left font-semibold text-slate-700 hidden lg:table-cell">Note</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {matches.map((match, i) => (
              <tr key={match.disease} className={i % 2 === 0 ? 'bg-white' : 'bg-slate-50/50'}>
                <td className="px-4 py-3">
                  <div className="flex items-center gap-2">
                    <span className="w-5 h-5 rounded-full bg-brand-100 text-brand-700 text-xs font-bold flex items-center justify-center flex-shrink-0">{i + 1}</span>
                    <span className="font-medium text-navy-900">{match.disease}</span>
                  </div>
                </td>
                <td className="px-4 py-3 text-right">
                  <span className="font-semibold text-brand-600">{formatScore(match.score)}%</span>
                </td>
                <td className="px-4 py-3 hidden sm:table-cell">
                  <div className="flex flex-wrap gap-1">
                    {match.matchedSymptoms.slice(0, 3).map((s) => (
                      <span key={s} className="inline-block px-2 py-0.5 rounded-full text-xs bg-green-50 text-green-700 border border-green-200 capitalize">
                        {s.replace(/_/g, ' ')}
                      </span>
                    ))}
                    {match.matchedSymptoms.length > 3 && (
                      <span className="text-xs text-slate-400">+{match.matchedSymptoms.length - 3} more</span>
                    )}
                  </div>
                </td>
                <td className="px-4 py-3 hidden md:table-cell">
                  <div className="flex flex-wrap gap-1">
                    {match.importantSymptoms.slice(0, 2).map((s) => (
                      <span key={s} className="inline-block px-2 py-0.5 rounded-full text-xs bg-brand-50 text-brand-700 border border-brand-200 capitalize">
                        {s.replace(/_/g, ' ')}
                      </span>
                    ))}
                  </div>
                </td>
                <td className="px-4 py-3 hidden lg:table-cell">
                  <span className="text-xs text-slate-500 italic">
                    Similar symptoms can occur in multiple conditions.
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
