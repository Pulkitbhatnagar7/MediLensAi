import Link from 'next/link';
import { ShieldCheck, Lock, Database, Trash2, ArrowRight } from 'lucide-react';
import { Disclaimer } from '@/components/Disclaimer';

export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-slate-50 py-10">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        {/* Header */}
        <div className="space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-brand-100 text-brand-800 text-xs font-semibold uppercase tracking-wider">
            Privacy-First Architecture
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-navy-900 tracking-tight flex items-center gap-3">
            <Lock className="w-8 h-8 text-brand-600" />
            <span>Privacy Policy &amp; Data Handling</span>
          </h1>
          <p className="text-slate-600 text-sm sm:text-base max-w-3xl">
            MediLens AI was intentionally engineered to eliminate the retention of personal health information (PHI). We do not collect, store, or sell user medical inquiries.
          </p>
        </div>

        {/* Disclaimer */}
        <Disclaimer variant="inline" />

        {/* Core Principles */}
        <div className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-sm space-y-6">
          <div className="border-b border-slate-100 pb-4">
            <h2 className="text-xl font-bold text-navy-900">Zero-Persistence Design Principles</h2>
            <p className="text-xs text-slate-500">How our architecture protects user confidentiality</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200 space-y-2.5">
              <div className="w-9 h-9 rounded-xl bg-teal-100 flex items-center justify-center text-teal-700">
                <Database className="w-5 h-5" />
              </div>
              <h3 className="font-bold text-navy-900 text-sm">No Backend Database</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                There is no PostgreSQL, MongoDB, MySQL, Firebase, or external cloud database connected to this application. Prediction queries are processed ephemerally in RAM by the serverless function and immediately cleared.
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200 space-y-2.5">
              <div className="w-9 h-9 rounded-xl bg-brand-100 flex items-center justify-center text-brand-700">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <h3 className="font-bold text-navy-900 text-sm">No Personal Identifiers (PII)</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                We never prompt for or record names, emails, phone numbers, IP addresses, medical record numbers, or birthdates. No user registration or account creation is required or offered.
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200 space-y-2.5">
              <div className="w-9 h-9 rounded-xl bg-purple-100 flex items-center justify-center text-purple-700">
                <Lock className="w-5 h-5" />
              </div>
              <h3 className="font-bold text-navy-900 text-sm">Client-Side History Only</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                When you run a prediction, the result is saved only into your local web browser&apos;s <code className="font-mono bg-slate-200 px-1 py-0.5 rounded text-slate-800">localStorage</code>. This data never leaves your device.
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200 space-y-2.5">
              <div className="w-9 h-9 rounded-xl bg-amber-100 flex items-center justify-center text-amber-700">
                <Trash2 className="w-5 h-5" />
              </div>
              <h3 className="font-bold text-navy-900 text-sm">Immediate Local Erasure</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                You can delete individual history records or clear the entire history cache at any time using the &ldquo;Clear All&rdquo; button on the History page or via browser cache deletion.
              </p>
            </div>
          </div>
        </div>

        {/* Third-Party Analytics Notice */}
        <div className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-sm space-y-4 text-xs sm:text-sm text-slate-700 leading-relaxed">
          <h2 className="text-lg font-bold text-navy-900">Third-Party Tracking &amp; Analytics</h2>
          <p>
            Many health portals embed third-party tracking pixels (e.g. Meta Pixel, Google Ads) that expose symptom search histories to commercial ad brokers. <strong>MediLens AI includes zero commercial tracking pixels, ad networks, or behavioral trackers.</strong>
          </p>
          <p>
            Standard HTTP server logs generated by serverless hosting providers (Vercel/Netlify) record standard network metadata for DDOS protection, but our API handlers intentionally do not log symptom payloads or health data into application log streams.
          </p>
        </div>

        {/* CTA */}
        <div className="pt-2 flex justify-between items-center">
          <Link href="/history" className="text-xs font-semibold text-slate-600 hover:text-brand-600">
            &larr; Manage Local History
          </Link>
          <Link href="/predict" className="btn-primary text-sm">
            <span>Start Symptom Check</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </div>
  );
}

