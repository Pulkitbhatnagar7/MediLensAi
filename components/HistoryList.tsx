'use client';

import { useState, useEffect } from 'react';
import { Trash2, Clock, AlertTriangle } from 'lucide-react';
import { HistoryItem } from '@/lib/types';
import { loadHistory, deleteHistoryItem, clearHistory } from '@/lib/storage/history';
import { formatDate, formatScore } from '@/lib/utils';
import { cn } from '@/lib/utils';

export function HistoryList() {
  const [items, setItems] = useState<HistoryItem[]>([]);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    setItems(loadHistory());
  }, []);

  const handleDelete = (id: string) => {
    deleteHistoryItem(id);
    setItems(loadHistory());
  };

  const handleClearAll = () => {
    if (window.confirm('Delete all prediction history? This cannot be undone.')) {
      clearHistory();
      setItems([]);
    }
  };

  if (!mounted) return <div className="animate-pulse h-32 bg-slate-100 rounded-xl" />;

  if (items.length === 0) {
    return (
      <div className="text-center py-16">
        <div className="w-16 h-16 rounded-full bg-slate-100 flex items-center justify-center mx-auto mb-4">
          <Clock className="w-8 h-8 text-slate-400" />
        </div>
        <h3 className="font-semibold text-slate-700 text-lg mb-2">No history yet</h3>
        <p className="text-slate-500 text-sm">Your prediction history will appear here. It is stored only in this browser.</p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <p className="text-sm text-slate-500">
          {items.length} prediction{items.length !== 1 ? 's' : ''} stored in this browser
        </p>
        <button onClick={handleClearAll} className="text-sm text-emergency-600 hover:text-emergency-700 font-medium transition-colors flex items-center gap-1.5">
          <Trash2 className="w-4 h-4" />
          Clear all
        </button>
      </div>

      {items.map((item) => (
        <div key={item.id} className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
          <div className="px-5 py-4">
            <div className="flex items-start justify-between gap-3 mb-3">
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <Clock className="w-3.5 h-3.5 text-slate-400" />
                  <span className="text-xs text-slate-500">{formatDate(item.timestamp)}</span>
                  {item.emergencyWarning && (
                    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs bg-emergency-50 text-emergency-700 border border-emergency-200">
                      <AlertTriangle className="w-3 h-3" />
                      Emergency flag
                    </span>
                  )}
                </div>
                <p className="text-xs text-slate-500">
                  {item.selectedSymptoms.length} symptom{item.selectedSymptoms.length !== 1 ? 's' : ''} · Model v{item.modelVersion}
                </p>
              </div>
              <button
                onClick={() => handleDelete(item.id)}
                className="p-2 rounded-lg text-slate-400 hover:text-emergency-600 hover:bg-emergency-50 transition-colors"
                aria-label="Delete this history item"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>

            {/* Top matches */}
            <div className="space-y-2">
              {item.topMatches.slice(0, 3).map((match, i) => (
                <div key={match.disease} className="flex items-center gap-3">
                  <span className={cn(
                    'w-5 h-5 rounded-full text-white text-xs font-bold flex items-center justify-center flex-shrink-0',
                    i === 0 ? 'bg-brand-600' : i === 1 ? 'bg-teal-600' : 'bg-slate-400'
                  )}>{i + 1}</span>
                  <span className="text-sm font-medium text-slate-700 flex-1">{match.disease}</span>
                  <span className="text-sm font-semibold text-brand-600">{formatScore(match.score)}%</span>
                </div>
              ))}
            </div>

            {/* Symptoms */}
            {item.selectedSymptoms.length > 0 && (
              <div className="mt-3 pt-3 border-t border-slate-100">
                <p className="text-xs text-slate-500 mb-2">Symptoms selected:</p>
                <div className="flex flex-wrap gap-1.5">
                  {item.selectedSymptoms.slice(0, 5).map((s) => (
                    <span key={s} className="px-2 py-0.5 rounded-full text-xs bg-slate-100 text-slate-600 border border-slate-200 capitalize">
                      {s.replace(/_/g, ' ')}
                    </span>
                  ))}
                  {item.selectedSymptoms.length > 5 && (
                    <span className="text-xs text-slate-400">+{item.selectedSymptoms.length - 5} more</span>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>
      ))}
    </div>
  );
}
