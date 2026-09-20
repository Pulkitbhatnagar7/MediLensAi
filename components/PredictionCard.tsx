'use client';

import { useState } from 'react';
import { ChevronDown, ChevronUp, Info } from 'lucide-react';
import { DiseaseMatch } from '@/lib/types';
import { cn, formatScore } from '@/lib/utils';

interface PredictionCardProps {
  /** The disease match object returned from the prediction API. */
  match: DiseaseMatch;
  /** 1-based rank (1 = top match). Affects colour scheme. */
  rank: number;
  className?: string;
}

/** Per-rank colour tokens for the card header and progress bar. */
const RANK_COLORS = [
  {
    bg: 'bg-brand-600',
    light: 'bg-brand-50',
    border: 'border-brand-200',
    text: 'text-brand-700',
    bar: 'bg-brand-500',
  },
  {
    bg: 'bg-teal-600',
    light: 'bg-teal-50',
    border: 'border-teal-200',
    text: 'text-teal-700',
    bar: 'bg-teal-500',
  },
  {
    bg: 'bg-slate-500',
    light: 'bg-slate-50',
    border: 'border-slate-200',
    text: 'text-slate-600',
    bar: 'bg-slate-400',
  },
] as const;

/**
 * PredictionCard — displays a single disease match result with:
 * - Rank badge, disease name, model-match score and progress bar
 * - Matched symptom chips (green) and top-contributing symptom chips (brand)
 * - Expandable explanation panel with ordered feature list and a caution note
 * - "Important symptoms not selected" section when available
 *
 * Rank-1 card starts expanded; rank 2+ start collapsed.
 */
export function PredictionCard({ match, rank, className }: PredictionCardProps) {
  const [expanded, setExpanded] = useState(rank === 1);

  const scorePercent = parseFloat(formatScore(match.score));
  const colors = RANK_COLORS[rank - 1] ?? RANK_COLORS[2];

  return (
    <div
      className={cn(
        'bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden',
        className
      )}
    >
      {/* ── Card header ───────────────────────────────────────────────────── */}
      <div
        className={cn(
          'px-5 py-4 border-b',
          colors.light,
          colors.border
        )}
      >
        <div className="flex items-start justify-between gap-3">
          {/* Rank + disease name */}
          <div className="flex items-center gap-3">
            <div
              className={cn(
                'w-8 h-8 rounded-full flex items-center justify-center text-white font-bold text-sm flex-shrink-0',
                colors.bg
              )}
              aria-label={`Rank ${rank}`}
            >
              {rank}
            </div>
            <div>
              <p className="text-xs font-medium text-slate-500 uppercase tracking-wide">
                Possible match
              </p>
              <h3 className="font-bold text-slate-900 text-lg leading-tight">
                {match.disease}
              </h3>
            </div>
          </div>

          {/* Score */}
          <div className="text-right flex-shrink-0">
            <p className="text-xs text-slate-500 mb-1">Model Match</p>
            <p className={cn('text-2xl font-bold', colors.text)}>
              {scorePercent}%
            </p>
          </div>
        </div>

        {/* Score progress bar */}
        <div className="mt-3 bg-white rounded-full h-2 overflow-hidden border border-slate-100">
          <div
            className={cn('h-full rounded-full transition-all duration-700', colors.bar)}
            style={{ width: `${scorePercent}%` }}
            role="progressbar"
            aria-valuenow={scorePercent}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-label={`Model match score: ${scorePercent}%`}
          />
        </div>
        <p className="text-xs text-slate-400 mt-1">
          Relative model score — not a clinical probability
        </p>
      </div>

      {/* ── Card body ─────────────────────────────────────────────────────── */}
      <div className="px-5 py-4 space-y-4">
        {/* Matched symptoms (green chips) */}
        {match.matchedSymptoms.length > 0 && (
          <div>
            <p className="text-xs font-semibold text-slate-500 uppercase tracking-wide mb-2">
              Symptoms selected
            </p>
            <div className="flex flex-wrap gap-1.5">
              {match.matchedSymptoms.map((s) => (
                <span
                  key={s}
                  className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium bg-green-50 text-green-700 border border-green-200 capitalize"
                >
                  {s.replace(/_/g, ' ')}
                </span>
              ))}
            </div>
          </div>
        )}

        {/* Top contributing symptoms (brand chips) */}
        {match.importantSymptoms.length > 0 && (
          <div>
            <p className="text-xs font-semibold text-slate-500 uppercase tracking-wide mb-2">
              Top contributing symptoms
            </p>
            <div className="flex flex-wrap gap-1.5">
              {match.importantSymptoms.map((s, i) => (
                <span
                  key={s}
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-medium bg-brand-50 text-brand-700 border border-brand-200 capitalize"
                >
                  <span className="text-brand-400 font-bold">{i + 1}.</span>
                  {s.replace(/_/g, ' ')}
                </span>
              ))}
            </div>
          </div>
        )}

        {/* Expand / collapse toggle */}
        <button
          onClick={() => setExpanded(!expanded)}
          className="flex items-center gap-1.5 text-sm text-brand-600 hover:text-brand-700 font-medium transition-colors"
          aria-expanded={expanded}
          aria-controls={`explanation-${rank}`}
        >
          {expanded ? (
            <ChevronUp className="w-4 h-4" />
          ) : (
            <ChevronDown className="w-4 h-4" />
          )}
          {expanded ? 'Hide' : 'Show'} explanation
        </button>

        {/* ── Expandable explanation panel ──────────────────────────────── */}
        {expanded && (
          <div
            id={`explanation-${rank}`}
            className="space-y-3"
          >
            {/* Why did the model produce this result? */}
            <div className="bg-slate-50 rounded-xl p-4 border border-slate-100">
              <div className="flex items-center gap-2 mb-2">
                <Info className="w-4 h-4 text-brand-500" />
                <p className="text-sm font-semibold text-slate-700">
                  Why did the model produce this result?
                </p>
              </div>
              {match.importantSymptoms.length > 0 ? (
                <>
                  <p className="text-sm text-slate-600 mb-2">
                    These selected symptoms contributed strongly to the
                    model&apos;s classification:
                  </p>
                  <ol className="space-y-1">
                    {match.importantSymptoms.map((s, i) => (
                      <li
                        key={s}
                        className="text-sm text-slate-700 flex items-center gap-2"
                      >
                        <span className="w-5 h-5 rounded-full bg-brand-100 text-brand-700 text-xs font-bold flex items-center justify-center flex-shrink-0">
                          {i + 1}
                        </span>
                        <span className="capitalize">{s.replace(/_/g, ' ')}</span>
                      </li>
                    ))}
                  </ol>
                  <p className="text-xs text-slate-400 mt-2 italic">
                    These symptoms contributed strongly to the model&apos;s
                    classification based on learned coefficients. They do not
                    prove a diagnosis.
                  </p>
                </>
              ) : (
                <p className="text-sm text-slate-500">
                  The model matched based on the overall symptom pattern.
                </p>
              )}
            </div>

            {/* Important symptoms NOT selected by the user */}
            {match.notSelectedImportant && match.notSelectedImportant.length > 0 && (
              <div className="bg-slate-50 rounded-xl p-4 border border-slate-100">
                <p className="text-sm font-semibold text-slate-700 mb-2">
                  Important symptoms not selected
                </p>
                <p className="text-xs text-slate-500 mb-2">
                  These are commonly associated with this disease in the
                  training dataset but were not part of your selection:
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {match.notSelectedImportant.map((s) => (
                    <span
                      key={s}
                      className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium bg-slate-100 text-slate-600 border border-slate-200 capitalize"
                    >
                      {s.replace(/_/g, ' ')}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* Caution box */}
            <div className="bg-amber-50 border border-amber-200 rounded-xl p-3">
              <p className="text-xs text-amber-800">
                <strong>Caution:</strong> Similar symptoms can occur in
                different conditions. This result does not confirm a diagnosis.
                Consult a qualified healthcare professional for proper
                evaluation.
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
