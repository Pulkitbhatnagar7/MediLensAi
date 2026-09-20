import Link from 'next/link';
import { HistoryList } from '@/components/HistoryList';
import { History, ShieldCheck, ArrowRight, Lock } from 'lucide-react';

export default function HistoryPage() {
  return (
    <div className="min-h-screen bg-slate-50 py-10">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Header */}
        <div className="space-y-2">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-brand-100 text-brand-800 text-xs font-semibold uppercase tracking-wider">
            Client-Side Storage
          </div>
          <h1 className="text-3xl font-extrabold text-navy-900 tracking-tight flex items-center gap-3">
            <History className="w-8 h-8 text-brand-600" />
            <span>Prediction History</span>
          </h1>
          <p className="text-slate-600 text-sm sm:text-base">
            Review previous symptom screening sessions saved locally on this device.
          </p>
        </div>

        {/* Privacy Note Banner */}
        <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm flex items-start gap-4">
          <div className="w-10 h-10 rounded-xl bg-slate-100 flex items-center justify-center text-slate-700 flex-shrink-0">
            <Lock className="w-5 h-5" />
          </div>
          <div className="text-xs sm:text-sm text-slate-600 space-y-1">
            <p className="font-bold text-navy-900">Stored Only in this Browser</p>
            <p>
              In accordance with our privacy-first architecture, your prediction history is stored exclusively in your browser&apos;s <code className="font-mono text-slate-800 bg-slate-100 px-1 py-0.5 rounded">localStorage</code>. No health data or history is ever sent to or stored on any server or database.
            </p>
          </div>
        </div>

        {/* History List Component */}
        <HistoryList />

        {/* CTA */}
        <div className="pt-6 border-t border-slate-200 flex justify-between items-center">
          <Link
            href="/predict"
            className="btn-primary text-sm"
          >
            <span>Run New Symptom Check</span>
            <ArrowRight className="w-4 h-4" />
          </Link>

          <Link
            href="/privacy"
            className="text-xs font-semibold text-slate-500 hover:text-brand-600"
          >
            Read Privacy Architecture &rarr;
          </Link>
        </div>
      </div>
    </div>
  );
}

