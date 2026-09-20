import Link from 'next/link';
import {
  Activity,
  ArrowRight,
  ShieldAlert,
  Brain,
  FileText,
  Lock,
  BarChart3,
  PhoneCall,
  CheckCircle2,
  Sparkles,
  BookOpen,
} from 'lucide-react';
import { Disclaimer } from '@/components/Disclaimer';

export default function HomePage() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-b from-brand-50/60 via-white to-slate-50 pt-16 pb-20 md:pt-24 md:pb-28 border-b border-slate-200/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center space-y-6">
            {/* AI Research badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-brand-100/80 border border-brand-200 text-brand-800 text-xs font-semibold tracking-wide shadow-sm">
              <Sparkles className="w-3.5 h-3.5 text-brand-600" />
              <span>EXPLAINABLE MACHINE LEARNING &bull; REAL-TIME INFERENCE</span>
            </div>

            {/* Title */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-navy-900 tracking-tight leading-tight">
              Understand symptoms.{' '}
              <span className="bg-gradient-to-r from-brand-600 to-teal-600 bg-clip-text text-transparent">
                Explore matches.
              </span>{' '}
              Make informed steps.
            </h1>

            {/* Subtitle */}
            <p className="text-lg sm:text-xl text-slate-600 leading-relaxed font-normal">
              <strong>MediLens AI</strong> is an intelligent machine-learning application designed for
              educational symptom pattern exploration and explainable disease screening using a
              transparent, serverless multiclass Logistic Regression model.
            </p>

            {/* Prominent Disclaimer Badge */}
            <div className="pt-2 pb-1">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-amber-50 border border-amber-300 text-amber-900 text-xs sm:text-sm font-medium shadow-sm">
                <ShieldAlert className="w-4 h-4 text-amber-600 flex-shrink-0" />
                <span>
                  <strong>Educational Screening Tool</strong> &mdash; Not a medical diagnosis. No personal data stored.
                </span>
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
              <Link
                href="/predict"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl bg-brand-600 text-white font-semibold text-base shadow-md hover:bg-brand-700 active:bg-brand-800 transition-all hover:shadow-lg"
              >
                <span>Start Symptom Check</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/how-it-works"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl bg-white border border-slate-300 text-slate-700 font-semibold text-base shadow-sm hover:bg-slate-50 transition-all"
              >
                <BookOpen className="w-4 h-4 text-slate-500" />
                <span>How It Works</span>
              </Link>
            </div>

            {/* Quick Emergency Notice for India */}
            <div className="pt-6">
              <div className="inline-flex items-center gap-3 px-4 py-2 rounded-lg bg-emergency-50/80 border border-emergency-200 text-emergency-800 text-xs font-medium">
                <PhoneCall className="w-3.5 h-3.5 text-emergency-600 animate-pulse" />
                <span>Experiencing severe symptoms or chest pain? Call <strong>112 (India)</strong> immediately.</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mandatory Disclaimer Section */}
      <section className="py-6 bg-amber-50/40 border-b border-amber-200/50">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <Disclaimer variant="inline" />
        </div>
      </section>

      {/* Feature Grid */}
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
            <h2 className="text-3xl font-bold text-navy-900 tracking-tight">
              Responsible AI for Healthcare Education
            </h2>
            <p className="text-slate-600 text-base leading-relaxed">
              Designed from the ground up for algorithmic transparency, privacy-first computing, and explainable AI insights.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Card 1 */}
            <div className="card-hover border-slate-200/80 flex flex-col justify-between">
              <div className="space-y-3">
                <div className="w-12 h-12 rounded-xl bg-brand-50 flex items-center justify-center text-brand-600 border border-brand-100">
                  <Brain className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold text-navy-900">AI-Based Screening</h3>
                <p className="text-slate-600 text-sm leading-relaxed">
                  Evaluates combinations from 132 structured symptoms against 41 disease classes using a calibrated multiclass Logistic Regression model.
                </p>
              </div>
              <div className="pt-4 mt-4 border-t border-slate-100">
                <span className="text-xs font-semibold text-brand-600">Pure TypeScript client/serverless runtime</span>
              </div>
            </div>

            {/* Card 2 */}
            <div className="card-hover border-slate-200/80 flex flex-col justify-between">
              <div className="space-y-3">
                <div className="w-12 h-12 rounded-xl bg-teal-50 flex items-center justify-center text-teal-600 border border-teal-100">
                  <Activity className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold text-navy-900">Explainable AI (XAI)</h3>
                <p className="text-slate-600 text-sm leading-relaxed">
                  Every prediction shows exact coefficient contributions, highlighting which symptoms drove the model result and which associated symptoms were absent.
                </p>
              </div>
              <div className="pt-4 mt-4 border-t border-slate-100">
                <span className="text-xs font-semibold text-teal-600">Full model interpretability</span>
              </div>
            </div>

            {/* Card 3 */}
            <div className="card-hover border-slate-200/80 flex flex-col justify-between">
              <div className="space-y-3">
                <div className="w-12 h-12 rounded-xl bg-emergency-50 flex items-center justify-center text-emergency-600 border border-emergency-100">
                  <ShieldAlert className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold text-navy-900">Emergency Awareness</h3>
                <p className="text-slate-600 text-sm leading-relaxed">
                  Rule-based emergency red-flag engine detects severe conditions (e.g. chest pressure, stroke signs) before ordinary prediction display.
                </p>
              </div>
              <div className="pt-4 mt-4 border-t border-slate-100">
                <span className="text-xs font-semibold text-emergency-600">Integrated India 112 shortcuts</span>
              </div>
            </div>

            {/* Card 4 */}
            <div className="card-hover border-slate-200/80 flex flex-col justify-between">
              <div className="space-y-3">
                <div className="w-12 h-12 rounded-xl bg-slate-100 flex items-center justify-center text-slate-700 border border-slate-200">
                  <Lock className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold text-navy-900">Zero Server Data Storage</h3>
                <p className="text-slate-600 text-sm leading-relaxed">
                  Privacy by design. No backend database, no user tracking, no health data logging. Prediction history stays strictly inside your browser localStorage.
                </p>
              </div>
              <div className="pt-4 mt-4 border-t border-slate-100">
                <span className="text-xs font-semibold text-slate-600">Client-side persistence only</span>
              </div>
            </div>

            {/* Card 5 */}
            <div className="card-hover border-slate-200/80 flex flex-col justify-between">
              <div className="space-y-3">
                <div className="w-12 h-12 rounded-xl bg-amber-50 flex items-center justify-center text-amber-600 border border-amber-100">
                  <FileText className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold text-navy-900">Downloadable PDF Reports</h3>
                <p className="text-slate-600 text-sm leading-relaxed">
                  Generates clean, timestamped educational summary reports directly in your browser with full symptom listings and medical disclaimers.
                </p>
              </div>
              <div className="pt-4 mt-4 border-t border-slate-100">
                <span className="text-xs font-semibold text-amber-700">No account required</span>
              </div>
            </div>

            {/* Card 6 */}
            <div className="card-hover border-slate-200/80 flex flex-col justify-between">
              <div className="space-y-3">
                <div className="w-12 h-12 rounded-xl bg-blue-50 flex items-center justify-center text-blue-600 border border-blue-100">
                  <BarChart3 className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold text-navy-900">Model Lab &amp; Analytics</h3>
                <p className="text-slate-600 text-sm leading-relaxed">
                  Complete evaluation metrics dashboard displaying test accuracy, macro F1, confusion matrix, and multi-model benchmark comparisons.
                </p>
              </div>
              <div className="pt-4 mt-4 border-t border-slate-100">
                <span className="text-xs font-semibold text-blue-600">Transparent evaluation</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Architecture Section */}
      <section className="py-16 bg-slate-50 border-t border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6 space-y-6">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-brand-100 text-brand-800 text-xs font-bold uppercase tracking-wider">
                Engineering Architecture
              </div>
              <h2 className="text-3xl font-extrabold text-navy-900 tracking-tight">
                AI-Powered Symptom Analysis for Smarter Health Insights
              </h2>
              <p className="text-slate-600 leading-relaxed text-sm sm:text-base">
                MediLens AI bridges machine learning research and modern web engineering. Instead of relying on slow, costly, or unreliable external LLM APIs, the system uses an offline-trained model exported to portable JSON for instantaneous serverless inference.
              </p>

              <div className="space-y-3 pt-2">
                {[
                  'Supervised Multi-Class Classification trained on 4,920 records & 41 diseases',
                  '132 binary symptom features engineered with deduplication & stratification',
                  'Inference in pure TypeScript — zero Python or heavyweight servers needed at runtime',
                  'Deployable directly to Vercel or Netlify serverless functions with zero config',
                  'Mathematical model explainability using logistic regression coefficients & softmax',
                ].map((point, index) => (
                  <div key={index} className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-5 h-5 text-teal-600 flex-shrink-0 mt-0.5" />
                    <span className="text-sm text-slate-700 font-medium">{point}</span>
                  </div>
                ))}
              </div>

              <div className="pt-4">
                <Link
                  href="/model"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-brand-600 hover:text-brand-800 transition-colors"
                >
                  <span>Explore Model Lab &amp; Benchmark Data</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>

            {/* Quick Demo Previews */}
            <div className="lg:col-span-6">
              <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 space-y-5">
                <div className="flex items-center justify-between border-b border-slate-100 pb-4">
                  <h3 className="font-bold text-navy-900 text-base">Sample Screening Scenarios</h3>
                  <span className="text-xs bg-slate-100 text-slate-600 px-2 py-1 rounded-md font-mono">
                    Sample Dataset Patterns
                  </span>
                </div>

                <div className="space-y-3">
                  <div className="p-4 rounded-xl bg-slate-50 border border-slate-100 space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-brand-700 uppercase">Scenario A: Common Cold</span>
                      <span className="text-xs text-slate-400">4 symptoms</span>
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {['continuous sneezing', 'chills', 'fatigue', 'cough'].map((s) => (
                        <span key={s} className="px-2 py-0.5 rounded-full text-xs bg-white text-slate-700 border border-slate-200">
                          {s}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="p-4 rounded-xl bg-slate-50 border border-slate-100 space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-teal-700 uppercase">Scenario B: GERD</span>
                      <span className="text-xs text-slate-400">4 symptoms</span>
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {['stomach pain', 'acidity', 'ulcers on tongue', 'vomiting'].map((s) => (
                        <span key={s} className="px-2 py-0.5 rounded-full text-xs bg-white text-slate-700 border border-slate-200">
                          {s}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="p-4 rounded-xl bg-slate-50 border border-slate-100 space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-amber-700 uppercase">Scenario C: Bronchial Asthma</span>
                      <span className="text-xs text-slate-400">4 symptoms</span>
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {['fatigue', 'cough', 'high fever', 'breathlessness'].map((s) => (
                        <span key={s} className="px-2 py-0.5 rounded-full text-xs bg-white text-slate-700 border border-slate-200">
                          {s}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="pt-2">
                  <Link
                    href="/predict"
                    className="w-full btn-primary text-center block"
                  >
                    Test Any Scenario in Symptom Checker
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* India Health Resources */}
      <section className="py-12 bg-white border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-gradient-to-br from-brand-900 to-navy-900 rounded-3xl p-8 sm:p-10 text-white shadow-xl">
            <div className="max-w-3xl space-y-4">
              <span className="inline-block px-3 py-1 rounded-full bg-brand-500/20 text-brand-300 text-xs font-bold uppercase tracking-wider border border-brand-400/30">
                Official India Healthcare Links
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
                Emergency &amp; Telemedicine Support in India
              </h2>
              <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
                MediLens AI is an educational screening prototype. For actual medical concerns, please reach out to licensed physicians or official Indian Government public health services.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 pt-4">
                <a
                  href="tel:112"
                  className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-xl bg-emergency-600 hover:bg-emergency-700 text-white font-bold text-sm transition-colors shadow-sm"
                >
                  <PhoneCall className="w-4 h-4" />
                  <span>Call Emergency 112 (India)</span>
                </a>
                <a
                  href="https://esanjeevaniopd.in"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-xl bg-white/10 hover:bg-white/20 text-white font-semibold text-sm transition-colors border border-white/20"
                >
                  <span>eSanjeevani National Telemedicine Service</span>
                </a>
              </div>
              <p className="text-xs text-slate-400 pt-2">
                External resources &bull; 112 is India&apos;s National Emergency Response Support System (ERSS) &bull; eSanjeevani is provided by the Ministry of Health and Family Welfare (MoHFW), Govt of India.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

