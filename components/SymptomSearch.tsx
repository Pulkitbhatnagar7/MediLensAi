'use client';

import { useState, useMemo, useRef, useCallback } from 'react';
import { Search, X, ChevronDown, ChevronUp, Check } from 'lucide-react';
import { cn } from '@/lib/utils';

export const SYMPTOM_CATEGORIES: Record<string, string[]> = {
  General: [
    'fatigue', 'high fever', 'mild fever', 'chills', 'sweating', 'shivering', 'weight loss',
    'weight gain', 'loss of appetite', 'malaise', 'restlessness', 'lethargy', 'anxiety',
    'dehydration', 'obesity', 'excessive hunger', 'increased appetite', 'irregular sugar level',
    'family history', 'extra marital contacts', 'history of alcohol consumption', 'receiving blood transfusion',
    'receiving unsterile injections', 'pallor'
  ],
  Respiratory: [
    'cough', 'breathlessness', 'continuous sneezing', 'runny nose', 'congestion',
    'mucoid sputum', 'rusty sputum', 'blood in sputum', 'throat irritation',
    'phlegm', 'sinus pressure', 'loss of smell'
  ],
  Digestive: [
    'nausea', 'vomiting', 'diarrhoea', 'constipation', 'stomach pain', 'abdominal pain',
    'acidity', 'indigestion', 'ulcers on tongue', 'belly pain', 'abdominal bloating',
    'swelling of stomach', 'distention of abdomen', 'loss of appetite',
    'pain during bowel movements', 'bloody stool', 'irritation in anus',
    'passage of gases', 'internal itching', 'spotting urination'
  ],
  Neurological: [
    'headache', 'dizziness', 'altered sensorium', 'seizures', 'unconscious',
    'slurred speech', 'loss of balance', 'unsteadiness', 'weakness',
    'sudden weakness', 'numbness', 'tingling', 'depression', 'irritability',
    'mood swings', 'lack of concentration', 'visual disturbances', 'blurred and distorted vision'
  ],
  Skin: [
    'itching', 'skin rash', 'nodal skin eruptions', 'dischromic patches',
    'yellowish skin', 'yellowing of skin', 'skin peeling', 'silver like dusting',
    'small dents in nails', 'inflammatory nails', 'blister', 'red sore around nose',
    'yellow crust ooze', 'pus filled pimples', 'blackheads', 'scurring', 'skin lesions',
    'bruising', 'prominent veins on calf', 'watering from eyes', 'redness of eyes'
  ],
  Musculoskeletal: [
    'joint pain', 'muscle pain', 'back pain', 'neck pain', 'knee pain', 'hip joint pain',
    'swelling joints', 'movement stiffness', 'stiff neck', 'muscle weakness',
    'muscle wasting', 'cramps', 'inflammation of joints', 'painful walking'
  ],
  Urinary: [
    'burning micturition', 'spotting urination', 'bladder discomfort', 'foul smell of urine',
    'continuous feel of urine', 'dark urine', 'yellow urine', 'polyuria'
  ],
  Cardiovascular: [
    'chest pain', 'fast heart rate', 'palpitations', 'swollen legs', 'swollen blood vessels',
    'cold hands and feet'
  ],
  Other: [
    'sunken eyes', 'fluid overload', 'excessive sweating', 'drying and tingling lips',
    'toxic look', 'pain behind the eyes', 'red spots over body',
    'enlarged thyroid', 'brittle nails', 'swollen extremities', 'puffy face and eyes',
    'abnormal menstruation', 'coma'
  ]
};

// Flatten all symptoms
const ALL_SYMPTOMS = Object.values(SYMPTOM_CATEGORIES).flat();
export const UNIQUE_SYMPTOMS = Array.from(new Set(ALL_SYMPTOMS)).sort();

interface SymptomSearchProps {
  selectedSymptoms: string[];
  onSymptomToggle: (symptom: string) => void;
  onClearAll: () => void;
  maxSymptoms?: number;
  availableSymptoms?: string[];
}

export function SymptomSearch({
  selectedSymptoms,
  onSymptomToggle,
  onClearAll,
  maxSymptoms = 30,
  availableSymptoms,
}: SymptomSearchProps) {
  const [query, setQuery] = useState('');
  const [letterFilter, setLetterFilter] = useState<string | null>(null);
  const [expandedCategories, setExpandedCategories] = useState<Set<string>>(new Set(['General', 'Respiratory']));
  const searchRef = useRef<HTMLInputElement>(null);

  const symptomPool = useMemo(() => {
    return availableSymptoms && availableSymptoms.length > 0 ? availableSymptoms : UNIQUE_SYMPTOMS;
  }, [availableSymptoms]);

  const selectedSet = useMemo(() => new Set(selectedSymptoms), [selectedSymptoms]);

  const filteredByQuery = useMemo(() => {
    if (!query && !letterFilter) return null; // show categories
    let filtered = symptomPool;
    if (query) {
      const q = query.toLowerCase().trim();
      filtered = filtered.filter((s) => 
        s.toLowerCase().includes(q) || s.toLowerCase().replace(/_/g, ' ').includes(q)
      );
    }
    if (letterFilter) {
      filtered = filtered.filter((s) => 
        s.toLowerCase().replace(/_/g, ' ').trim().startsWith(letterFilter.toLowerCase())
      );
    }
    return filtered;
  }, [query, letterFilter, symptomPool]);

  const toggleCategory = useCallback((cat: string) => {
    setExpandedCategories((prev) => {
      const next = new Set(prev);
      if (next.has(cat)) next.delete(cat);
      else next.add(cat);
      return next;
    });
  }, []);

  const canSelect = selectedSymptoms.length < maxSymptoms;
  const letters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('');

  return (
    <div className="space-y-4">
      {/* Search input */}
      <div className="relative">
        <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
        <input
          ref={searchRef}
          type="text"
          value={query}
          onChange={(e) => { setQuery(e.target.value); setLetterFilter(null); }}
          placeholder="Search symptoms (e.g. fever, headache, cough, joint pain)..."
          className="w-full pl-10 pr-10 py-3 rounded-xl border border-slate-200 bg-white text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-transparent text-sm shadow-sm"
          aria-label="Search symptoms"
        />
        {query && (
          <button
            type="button"
            onClick={() => setQuery('')}
            className="absolute right-3.5 top-1/2 -translate-y-1/2 p-0.5 rounded text-slate-400 hover:text-slate-600"
            aria-label="Clear search"
          >
            <X className="w-4 h-4" />
          </button>
        )}
      </div>

      {/* Letter filter */}
      {!query && (
        <div className="flex flex-wrap items-center gap-1" role="group" aria-label="Filter by letter">
          <button
            type="button"
            onClick={() => setLetterFilter(null)}
            className={cn(
              'px-2.5 py-1 rounded-lg text-xs font-semibold transition-colors',
              !letterFilter ? 'bg-brand-600 text-white' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
            )}
          >
            All
          </button>
          {letters.map((letter) => (
            <button
              key={letter}
              type="button"
              onClick={() => setLetterFilter(letterFilter === letter ? null : letter)}
              className={cn(
                'w-6 h-6 rounded-md text-xs font-medium transition-colors flex items-center justify-center',
                letterFilter === letter ? 'bg-brand-600 text-white' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              )}
            >
              {letter}
            </button>
          ))}
        </div>
      )}

      {/* Selected count and clear button */}
      {selectedSymptoms.length > 0 && (
        <div className="flex items-center justify-between bg-brand-50/80 border border-brand-200/80 rounded-xl px-4 py-2.5">
          <span className="text-sm text-brand-800 font-medium">
            {selectedSymptoms.length} symptom{selectedSymptoms.length !== 1 ? 's' : ''} selected
            {selectedSymptoms.length >= maxSymptoms && ' (maximum reached)'}
          </span>
          <button
            type="button"
            onClick={onClearAll}
            className="text-xs text-brand-600 hover:text-brand-800 font-medium underline underline-offset-2 transition-colors"
          >
            Clear all
          </button>
        </div>
      )}

      {/* Symptom list */}
      <div className="max-h-96 overflow-y-auto scrollbar-thin rounded-xl border border-slate-200 bg-white p-2">
        {filteredByQuery !== null ? (
          // Search or Letter filter results
          <div className="p-2">
            {filteredByQuery.length === 0 ? (
              <p className="text-sm text-slate-500 text-center py-6">
                No symptoms found matching &quot;{query || letterFilter}&quot;
              </p>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
                {filteredByQuery.map((symptom) => (
                  <SymptomItem
                    key={symptom}
                    symptom={symptom}
                    selected={selectedSet.has(symptom)}
                    disabled={!selectedSet.has(symptom) && !canSelect}
                    onToggle={() => onSymptomToggle(symptom)}
                  />
                ))}
              </div>
            )}
          </div>
        ) : (
          // Categorized view
          Object.entries(SYMPTOM_CATEGORIES).map(([category, symptoms]) => {
            const availableInCat = symptoms.filter((s) => symptomPool.includes(s));
            if (availableInCat.length === 0) return null;
            const expanded = expandedCategories.has(category);
            const selectedInCat = availableInCat.filter((s) => selectedSet.has(s)).length;

            return (
              <div key={category} className="border-b border-slate-100 last:border-0">
                <button
                  type="button"
                  onClick={() => toggleCategory(category)}
                  className="w-full flex items-center justify-between px-3 py-2.5 hover:bg-slate-50 rounded-lg transition-colors text-left"
                  aria-expanded={expanded}
                >
                  <div className="flex items-center gap-2">
                    <span className="font-semibold text-slate-800 text-sm">{category}</span>
                    <span className="text-xs text-slate-400">({availableInCat.length})</span>
                    {selectedInCat > 0 && (
                      <span className="px-1.5 py-0.2 rounded-full text-xs bg-brand-100 text-brand-700 font-semibold">
                        {selectedInCat} active
                      </span>
                    )}
                  </div>
                  {expanded ? <ChevronUp className="w-4 h-4 text-slate-400" /> : <ChevronDown className="w-4 h-4 text-slate-400" />}
                </button>
                {expanded && (
                  <div className="px-2 pb-3 pt-1 grid grid-cols-1 sm:grid-cols-2 gap-1.5">
                    {availableInCat.map((symptom) => (
                      <SymptomItem
                        key={symptom}
                        symptom={symptom}
                        selected={selectedSet.has(symptom)}
                        disabled={!selectedSet.has(symptom) && !canSelect}
                        onToggle={() => onSymptomToggle(symptom)}
                      />
                    ))}
                  </div>
                )}
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}

function SymptomItem({
  symptom,
  selected,
  disabled,
  onToggle,
}: {
  symptom: string;
  selected: boolean;
  disabled: boolean;
  onToggle: () => void;
}) {
  return (
    <button
      type="button"
      onClick={disabled ? undefined : onToggle}
      disabled={disabled}
      className={cn(
        'flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm text-left w-full transition-colors border',
        selected
          ? 'bg-brand-50 text-brand-900 border-brand-300 font-medium'
          : disabled
          ? 'text-slate-300 border-transparent cursor-not-allowed'
          : 'text-slate-700 hover:bg-slate-50 border-slate-100'
      )}
      aria-pressed={selected}
      aria-label={`${selected ? 'Remove' : 'Add'} ${symptom.replace(/_/g, ' ')}`}
    >
      <div
        className={cn(
          'w-4 h-4 rounded border flex items-center justify-center flex-shrink-0 transition-colors',
          selected ? 'bg-brand-600 border-brand-600 text-white' : 'border-slate-300 bg-white'
        )}
      >
        {selected && <Check className="w-3 h-3" />}
      </div>
      <span className="capitalize leading-tight">{symptom.replace(/_/g, ' ')}</span>
    </button>
  );
}
