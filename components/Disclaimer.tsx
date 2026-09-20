import { AlertTriangle } from 'lucide-react';
import { cn } from '@/lib/utils';

interface DisclaimerProps {
  /**
   * 'banner'  — Full card with icon block (default, used at top of result pages)
   * 'inline'  — Compact highlighted box, used mid-page near results
   * 'compact' — Single line with small icon, used in tight spaces
   */
  variant?: 'banner' | 'inline' | 'compact';
  className?: string;
}

/**
 * Disclaimer component — renders a medical-use disclaimer in three visual
 * densities. All variants communicate that MediLens AI is an educational
 * tool and NOT a substitute for professional medical advice.
 */
export function Disclaimer({ variant = 'banner', className }: DisclaimerProps) {
  // ── Compact ──────────────────────────────────────────────────────────────
  if (variant === 'compact') {
    return (
      <p
        className={cn(
          'text-xs text-amber-700 flex items-center gap-1',
          className
        )}
      >
        <AlertTriangle className="w-3 h-3 flex-shrink-0" />
        Educational screening tool — not a medical diagnosis.
      </p>
    );
  }

  // ── Inline ────────────────────────────────────────────────────────────────
  if (variant === 'inline') {
    return (
      <div
        className={cn(
          'flex items-start gap-2 bg-amber-50 border border-amber-200 rounded-lg p-3 text-sm text-amber-800',
          className
        )}
      >
        <AlertTriangle className="w-4 h-4 mt-0.5 flex-shrink-0 text-amber-600" />
        <div>
          <strong className="font-semibold">Educational use only.</strong>{' '}
          Results are model-generated possible matches based on selected symptoms
          and the training dataset. This tool cannot confirm or rule out a
          disease. Do not delay professional medical care because of this result.
        </div>
      </div>
    );
  }

  // ── Banner (default) ──────────────────────────────────────────────────────
  return (
    <div
      className={cn(
        'bg-amber-50 border border-amber-200 rounded-xl p-4',
        className
      )}
    >
      <div className="flex items-start gap-3">
        <div className="w-8 h-8 rounded-lg bg-amber-100 flex items-center justify-center flex-shrink-0">
          <AlertTriangle className="w-4 h-4 text-amber-600" />
        </div>
        <div>
          <h3 className="font-semibold text-amber-900 text-sm mb-1">
            Educational Screening Tool — Not a Medical Diagnosis
          </h3>
          <p className="text-amber-800 text-sm leading-relaxed">
            Results are model-generated possible matches based on the selected
            symptoms and the training dataset. This tool{' '}
            <strong>cannot confirm or rule out a disease</strong>. Do not delay
            professional medical care because of this result. If you are
            concerned about your health, please consult a qualified healthcare
            professional.
          </p>
        </div>
      </div>
    </div>
  );
}
