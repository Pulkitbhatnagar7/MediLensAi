'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import {
  ArrowLeft,
  RotateCcw,
  AlertTriangle,
  ChevronDown,
  ChevronUp,
  Activity,
  PhoneCall,
  Sparkles,
} from 'lucide-react';
import { PredictionCard } from '@/components/PredictionCard';
import { ResultChart } from '@/components/ResultChart';
import { ComparisonTable } from '@/components/ComparisonTable';
import { EmergencyAlert } from '@/components/EmergencyAlert';
import { PdfReportButton } from '@/components/PdfReportButton';
import { Disclaimer } from '@/components/Disclaimer';
import { PredictionResult } from '@/lib/types';
import { formatDate } from '@/lib/utils';

export default function ResultsPage() {
  const [result, setResult] = useState<PredictionResult | null>(null);
  const [mounted, setMounted] = useState(false);
  const [limitationsOpen, setLimitationsOpen] = useState(false);

  useEffect(() => {
    setMounted(true);
    const stored = sessionStorage.getItem('medilens_latest_result');
    if (stored) {
      try {
        const parsed = JSON.parse(stored);
        setResult(parsed);
      } catch (e) {
        console.error('Failed to parse latest prediction result:', e);
      }
    }
  }, []);

  if (!mounted) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center p-6">
        <div className="animate-pulse space-y-4 max-w-lg w-full">
          <div className="h-8 bg-slate-200 rounded-xl w-2/3 mx-auto" />
          <div className="h-4 bg-slate-200 rounded-lg w-1/2 mx-auto" />
          <div className="h-64 bg-slate-200 rounded-2xl" />
        </div>
      </div>
    );
  }

  // Fallback if user navigates to /results without predicting
  if (!result || !result.topMatches || result.topMatches.length === 0) {
    return (
      <div className="min-h-screen bg-slate-50 py-16 px-4">
        <div className="max-w-xl mx-auto text-center bg-white p-8 rounded-3xl border border-slate-200 shadow-sm space-y-5">
          <div className="w-14 h-14 rounded-2xl bg-brand-50 flex items-center justify-center text-brand-600 mx-auto">
            <Activity className="w-7 h-7" />
          </div>
          <h2 className="text-2xl font-bold text-navy-900">No Active Analysis Found</h2>
          <p className="text-slate-600 text-sm leading-relaxed">
            You haven&apos;t run a symptom analysis yet in this session. Return to the symptom checker to choose your symptoms or test a demo scenario.
          </p>
          <div className="pt-2">
            <Link href="/predict" className="btn-primary">
              Start Symptom Check
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 py-10">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Top bar with back and actions */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <Link
            href="/predict"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-slate-600 hover:text-brand-600 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Modify Symptoms</span>
          </Link>

          <div className="flex flex-wrap items-center gap-2.5">
            <Link
              href="/predict"
              className="btn-secondary text-xs py-2 px-3.5"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>New Check</span>
            </Link>
            <PdfReportButton result={result} className="text-xs py-2 px-3.5" />
          </div>
        </div>

        {/* Emergency Alert (Runs BEFORE ordinary results if triggered) */}
        {result.emergencyWarning && result.warningMessages && result.warningMessages.length > 0 && (
          <EmergencyAlert messages={result.warningMessages} />
        )}

        {/* Results Header */}
        <div className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-sm space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-100 pb-4">
            <div>
              <span className="inline-block px-3 py-1 rounded-full bg-brand-50 text-brand-700 text-xs font-bold uppercase tracking-wider mb-2">
                Educational Model Matches
              </span>
              <h1 className="text-2xl sm:text-3xl font-extrabold text-navy-900 tracking-tight">
                Your Symptom Analysis
              </h1>
              <p className="text-slate-500 text-xs sm:text-sm mt-1">
                These are educational model matches based on the {result.selectedSymptoms.length} symptom
                {result.selectedSymptoms.length !== 1 ? 's' : ''} you entered &bull; {formatDate(result.timestamp)}
              </p>
            </div>
            <div className="flex flex-col sm:items-end text-xs text-slate-400 font-mono">
              <span>ID: {result.predictionId.slice(0, 16)}</span>
              <span>Model: v{result.modelVersion}</span>
            </div>
          </div>

          <Disclaimer variant="inline" />

          {/* Selected Symptoms Badges */}
          <div className="space-y-2 pt-2">
            <p className="text-xs font-semibold text-slate-500 uppercase tracking-wide">
              Analyzed Symptoms ({result.selectedSymptoms.length})
            </p>
            <div className="flex flex-wrap gap-1.5">
              {result.selectedSymptoms.map((symptom) => (
                <span
                  key={symptom}
                  className="px-3 py-1 rounded-full text-xs font-medium bg-brand-50 text-brand-700 border border-brand-200 capitalize"
                >
                  {symptom.replace(/_/g, ' ')}
                </span>
              ))}
            </div>
          </div>

          {result.unknownSymptoms && result.unknownSymptoms.length > 0 && (
            <div className="p-3 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-600">
              <span className="font-semibold">Unrecognized symptoms: </span>
              {result.unknownSymptoms.join(', ')} (not present in the 132-symptom training vocabulary).
            </div>
          )}
        </div>

        {/* Top 3 Matches Cards */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-bold text-navy-900 flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-brand-600" />
              <span>Top 3 Possible Matches</span>
            </h2>
            <span className="text-xs text-slate-400">Ranked by Logistic Regression Softmax Score</span>
          </div>

          <div className="grid grid-cols-1 gap-5">
            {result.topMatches.map((match, idx) => (
              <PredictionCard key={match.disease} match={match} rank={idx + 1} />
            ))}
          </div>
        </div>

        {/* Model Score Comparison Bar Chart */}
        <div className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-sm space-y-4">
          <ResultChart matches={result.topMatches} />
        </div>

        {/* Top-3 Comparison Table */}
        <div className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-sm space-y-4">
          <div className="border-b border-slate-100 pb-3">
            <h3 className="text-lg font-bold text-navy-900">Compare Top Results</h3>
            <p className="text-xs text-slate-500">
              Side-by-side view of matched vs absent symptoms across the top 3 candidate diseases
            </p>
          </div>
          <ComparisonTable matches={result.topMatches} />
        </div>

        {/* Collapsible Model Limitations Section */}
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
          <button
            type="button"
            onClick={() => setLimitationsOpen(!limitationsOpen)}
            className="w-full flex items-center justify-between px-6 py-4 text-left hover:bg-slate-50 transition-colors"
            aria-expanded={limitationsOpen}
          >
            <div className="flex items-center gap-2.5">
              <AlertTriangle className="w-4 h-4 text-amber-600" />
              <span className="font-bold text-navy-900 text-sm">
                Important Limitations &amp; Educational Notice
              </span>
            </div>
            {limitationsOpen ? (
              <ChevronUp className="w-4 h-4 text-slate-400" />
            ) : (
              <ChevronDown className="w-4 h-4 text-slate-400" />
            )}
          </button>

          {limitationsOpen && (
            <div className="px-6 pb-6 pt-2 text-xs sm:text-sm text-slate-600 space-y-2.5 border-t border-slate-100 bg-slate-50/50 animate-fade-in">
              <p>&bull; <strong>Academic Training Dataset:</strong> The model was trained on an open academic research dataset containing 4,920 records across 41 disease classes.</p>
              <p>&bull; <strong>Not Representative of Real Populations:</strong> The dataset is synthetically compiled/curated and does not reflect real-world epidemiological demographics or prevalence.</p>
              <p>&bull; <strong>Symptom Overlap:</strong> In clinical medicine, diseases share overlapping symptoms (e.g. fever, headache, nausea). A statistical classifier ranks mathematical patterns, not biological causality.</p>
              <p>&bull; <strong>Errors Possible:</strong> Statistical models can produce false positives and false negatives. Never base medical treatment on this output.</p>
              <p>&bull; <strong>Match Score vs Clinical Probability:</strong> The percentage score represents relative softmax distribution among the 41 trained classes, not a calibrated likelihood that a user actually has the disease.</p>
              <p>&bull; <strong>Professional Consultation:</strong> Any concerning, persistent, or worsening symptoms require evaluation by a licensed healthcare professional.</p>
              <p>&bull; <strong>Emergency Red Flags:</strong> If you suspect a medical emergency, call <strong>112 (India)</strong> or go to the nearest emergency department immediately.</p>
            </div>
          )}
        </div>

        {/* External Resources Box */}
        <div className="bg-gradient-to-r from-teal-50 to-brand-50 border border-teal-200 rounded-2xl p-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <h4 className="font-bold text-navy-900 text-sm">Need Official Medical Consultation?</h4>
            <p className="text-slate-600 text-xs mt-0.5">
              Consult a certified doctor online using India&apos;s National Telemedicine Service (eSanjeevani).
            </p>
          </div>
          <div className="flex items-center gap-3">
            <a
              href="https://esanjeevaniopd.in"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary text-xs py-2 px-4 whitespace-nowrap"
            >
              Open eSanjeevani OPD
            </a>
            <a
              href="tel:112"
              className="btn-danger text-xs py-2 px-4 whitespace-nowrap"
            >
              <PhoneCall className="w-3.5 h-3.5" />
              <span>Call 112</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

