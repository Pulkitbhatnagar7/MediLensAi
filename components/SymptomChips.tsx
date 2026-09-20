'use client';

import { X } from 'lucide-react';
import { cn } from '@/lib/utils';

interface SymptomChipsProps {
  /** Array of symptom strings (snake_case or human-readable) to render as chips. */
  symptoms: string[];
  /** Called when the user clicks the × on an individual chip. Omit for readonly mode. */
  onRemove?: (symptom: string) => void;
  /** Called when the user clicks "Clear all". Omit to hide the button. */
  onClearAll?: () => void;
  /**
   * 'default'  — chips are removable (shows × button)
   * 'readonly' — chips are display-only
   */
  variant?: 'default' | 'readonly';
  /** Accessible label shown above the chip list (also used for aria-label). */
  label?: string;
  className?: string;
}

/**
 * SymptomChips — renders the currently selected symptoms as a dismissible
 * pill list. Renders nothing when the symptoms array is empty.
 */
export function SymptomChips({
  symptoms,
  onRemove,
  onClearAll,
  variant = 'default',
  label = 'Selected symptoms',
  className,
}: SymptomChipsProps) {
  if (symptoms.length === 0) return null;

  return (
    <div className={cn('space-y-2', className)}>
      {/* Header row */}
      <div className="flex items-center justify-between gap-2">
        <p className="text-sm font-medium text-slate-600">
          {label}{' '}
          <span className="text-slate-400 font-normal">({symptoms.length})</span>
        </p>
        {variant === 'default' && onClearAll && symptoms.length > 0 && (
          <button
            onClick={onClearAll}
            className="text-xs text-slate-400 hover:text-slate-600 transition-colors underline underline-offset-2"
            aria-label="Clear all selected symptoms"
          >
            Clear all
          </button>
        )}
      </div>

      {/* Chip list */}
      <div className="flex flex-wrap gap-2" role="list" aria-label={label}>
        {symptoms.map((symptom) => (
          <div
            key={symptom}
            role="listitem"
            className={cn(
              'inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-sm font-medium',
              'bg-brand-50 text-brand-700 border border-brand-200',
              variant === 'default' && onRemove ? 'pr-1.5' : ''
            )}
          >
            <span className="capitalize">{symptom.replace(/_/g, ' ')}</span>
            {variant === 'default' && onRemove && (
              <button
                onClick={() => onRemove(symptom)}
                className="rounded-full p-0.5 hover:bg-brand-200 transition-colors"
                aria-label={`Remove ${symptom.replace(/_/g, ' ')}`}
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
