import { PhoneCall, AlertOctagon, X } from 'lucide-react';
import { cn } from '@/lib/utils';

interface EmergencyAlertProps {
  /** One or more warning messages to display (e.g. from symptom triage logic). */
  messages: string[];
  /** Optional callback to dismiss the alert. If omitted, no dismiss button is shown. */
  onDismiss?: () => void;
  className?: string;
}

/**
 * EmergencyAlert — renders a high-visibility alert when the symptom triage
 * logic detects potentially serious or life-threatening symptom combinations.
 *
 * Renders nothing when `messages` is empty or undefined.
 * Uses `role="alert"` and `aria-live="assertive"` so screen readers
 * announce the alert immediately.
 */
export function EmergencyAlert({
  messages,
  onDismiss,
  className,
}: EmergencyAlertProps) {
  if (!messages || messages.length === 0) return null;

  return (
    <div
      role="alert"
      aria-live="assertive"
      className={cn(
        'bg-red-50 border-2 border-red-500 rounded-2xl p-5 shadow-lg',
        className
      )}
    >
      <div className="flex items-start gap-4">
        {/* Icon */}
        <div className="w-10 h-10 rounded-xl bg-red-100 flex items-center justify-center flex-shrink-0">
          <AlertOctagon className="w-5 h-5 text-red-600" />
        </div>

        <div className="flex-1 min-w-0">
          {/* Title row */}
          <div className="flex items-center justify-between gap-3 mb-2">
            <h3 className="font-bold text-red-900 text-base">
              ⚠ Potential Emergency Warning
            </h3>
            {onDismiss && (
              <button
                onClick={onDismiss}
                className="p-1 rounded hover:bg-red-100 text-red-600 transition-colors flex-shrink-0"
                aria-label="Dismiss emergency warning"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          {/* Warning messages */}
          <div className="space-y-2 mb-4">
            {messages.map((msg, i) => (
              <p key={i} className="text-red-800 text-sm leading-relaxed">
                {msg}
              </p>
            ))}
          </div>

          {/* Instruction */}
          <p className="text-red-700 text-sm font-medium mb-4">
            Do not rely on this website for assessment. Seek urgent medical care
            immediately.
          </p>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row gap-3">
            <a
              href="tel:112"
              className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-red-600 text-white font-bold text-base hover:bg-red-700 transition-colors shadow-sm"
            >
              <PhoneCall className="w-5 h-5" />
              Call 112 — India Emergency
            </a>
            <div className="flex items-center px-4 py-2 rounded-xl bg-white border border-red-200 text-red-700 text-sm">
              <strong>112</strong>&nbsp;— India Emergency Response Support
              System (ERSS)
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
