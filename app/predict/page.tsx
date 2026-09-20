'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import {
  ShieldAlert,
  ArrowRight,
  ArrowLeft,
  Sparkles,
  CheckCircle2,
  AlertCircle,
  Loader2,
  MessageSquare,
  ListPlus,
  RefreshCw,
} from 'lucide-react';
import { SymptomSearch } from '@/components/SymptomSearch';
import { SymptomChips } from '@/components/SymptomChips';
import { Disclaimer } from '@/components/Disclaimer';
import { extractSymptomsFromText } from '@/lib/symptoms/aliases';
import { saveToHistory } from '@/lib/storage/history';
import { PredictResponse } from '@/lib/types';

const DEMO_CASES = [
  {
    id: 'demo_cold',
    title: 'Demo Case 1: Common Cold pattern',
    symptoms: ['continuous_sneezing', 'chills', 'fatigue', 'cough', 'headache'],
    description: 'Upper respiratory symptom pattern from dataset.',
  },
  {
    id: 'demo_gerd',
    title: 'Demo Case 2: GERD pattern',
    symptoms: ['stomach_pain', 'acidity', 'ulcers_on_tongue', 'vomiting', 'chest_pain'],
    description: 'Digestive and acidity symptom cluster.',
  },
  {
    id: 'demo_dengue',
    title: 'Demo Case 3: Dengue pattern',
    symptoms: ['skin_rash', 'chills', 'joint_pain', 'vomiting', 'fatigue', 'high_fever'],
    description: 'Systemic febrile pattern from dataset.',
  },
  {
    id: 'demo_emergency',
    title: 'Demo Case 4: Red Flag / Warning Sign',
    symptoms: ['chest_pain', 'breathlessness'],
    description: 'Demonstrates emergency rule trigger and immediate 112 guidance.',
  },
];

export default function PredictPage() {
  const router = useRouter();

  // Wizard state: 1 = Welcome/Safety, 2 = Select Symptoms, 3 = Natural Language, 4 = Review
  const [currentStep, setCurrentStep] = useState<number>(1);
  const [selectedSymptoms, setSelectedSymptoms] = useState<string[]>([]);
  const [freeText, setFreeText] = useState<string>('');
  const [detectedFromText, setDetectedFromText] = useState<string[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  // Toggle symptom selection
  const handleToggleSymptom = (symptom: string) => {
    setSelectedSymptoms((prev) =>
      prev.includes(symptom)
        ? prev.filter((s) => s !== symptom)
        : [...prev, symptom]
    );
  };

  // Clear all symptoms
  const handleClearAll = () => {
    setSelectedSymptoms([]);
    setDetectedFromText([]);
  };

  // Load a demo scenario
  const handleLoadDemo = (caseSymptoms: string[]) => {
    setSelectedSymptoms(caseSymptoms);
    setCurrentStep(2); // Jump directly to symptom selection
  };

  // Parse natural language input
  const handleExtractFromText = () => {
    if (!freeText.trim()) return;
    const { detected } = extractSymptomsFromText(freeText, []);
    // Normalize and add non-duplicates
    const newDetected = detected.filter(
      (d) => !selectedSymptoms.some((s) => s.toLowerCase() === d.toLowerCase())
    );
    setDetectedFromText(newDetected);
  };

  const handleConfirmDetected = (symptom: string) => {
    if (!selectedSymptoms.includes(symptom)) {
      setSelectedSymptoms((prev) => [...prev, symptom]);
    }
    setDetectedFromText((prev) => prev.filter((s) => s !== symptom));
  };

  const handleConfirmAllDetected = () => {
    const combined = Array.from(new Set([...selectedSymptoms, ...detectedFromText]));
    setSelectedSymptoms(combined);
    setDetectedFromText([]);
  };

  // Run the analysis API
  const handleAnalyze = async () => {
    if (selectedSymptoms.length === 0) {
      setErrorMessage('Please select at least one symptom to proceed.');
      return;
    }

    setLoading(true);
    setErrorMessage(null);

    try {
      const res = await fetch('/api/predict', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          symptoms: selectedSymptoms,
          freeText: freeText.trim() || undefined,
        }),
      });

      const data: PredictResponse = await res.json();

      if (!res.ok || !data.success) {
        throw new Error(data.error || 'Prediction service failed.');
      }

      // Save to local history
      saveToHistory({
        id: data.predictionId,
        timestamp: new Date().toISOString(),
        selectedSymptoms: data.selectedSymptoms,
        topMatches: data.topMatches,
        modelVersion: data.modelVersion,
        emergencyWarning: data.emergencyWarning,
      });

      // Save in sessionStorage so results page can display it
      sessionStorage.setItem('medilens_latest_result', JSON.stringify(data));

      // Navigate to results page
      router.push('/results');
    } catch (err) {
      console.error('Prediction request failed:', err);
      setErrorMessage(
        err instanceof Error
          ? err.message
          : 'Unable to complete symptom analysis. Please ensure the model is trained.'
      );
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 py-10">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Header */}
        <div className="space-y-2 text-center sm:text-left">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-brand-100 text-brand-800 text-xs font-semibold uppercase tracking-wider">
            Symptom Screening Wizard
          </div>
          <h1 className="text-3xl font-extrabold text-navy-900 tracking-tight">
            Educational Symptom Checker
          </h1>
          <p className="text-slate-600 text-sm sm:text-base">
            Follow the guided steps below to select symptoms and run pattern classification against our academic dataset.
          </p>
        </div>

        {/* Multi-step progress bar */}
        <div className="bg-white rounded-2xl border border-slate-200 p-4 shadow-sm">
          <div className="flex items-center justify-between mb-2">
            {[
              { num: 1, label: 'Safety Note' },
              { num: 2, label: 'Select Symptoms' },
              { num: 3, label: 'Describe (Optional)' },
              { num: 4, label: 'Review & Analyze' },
            ].map((step) => (
              <button
                key={step.num}
                type="button"
                onClick={() => setCurrentStep(step.num)}
                className={`flex flex-col sm:flex-row items-center gap-1.5 text-xs font-medium transition-colors ${
                  currentStep === step.num
                    ? 'text-brand-600 font-bold'
                    : currentStep > step.num
                    ? 'text-teal-600'
                    : 'text-slate-400'
                }`}
              >
                <div
                  className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold transition-all ${
                    currentStep === step.num
                      ? 'bg-brand-600 text-white ring-4 ring-brand-100'
                      : currentStep > step.num
                      ? 'bg-teal-600 text-white'
                      : 'bg-slate-100 text-slate-500'
                  }`}
                >
                  {currentStep > step.num ? <CheckCircle2 className="w-4 h-4" /> : step.num}
                </div>
                <span className="hidden md:inline">{step.label}</span>
              </button>
            ))}
          </div>

          <div className="w-full bg-slate-100 h-1.5 rounded-full overflow-hidden mt-3">
            <div
              className="bg-brand-600 h-full transition-all duration-300 rounded-full"
              style={{ width: `${(currentStep / 4) * 100}%` }}
            />
          </div>
        </div>

        {/* Error Alert */}
        {errorMessage && (
          <div className="p-4 rounded-xl bg-emergency-50 border border-emergency-200 text-emergency-800 flex items-start gap-3 animate-fade-in">
            <AlertCircle className="w-5 h-5 text-emergency-600 flex-shrink-0 mt-0.5" />
            <div className="flex-1">
              <p className="font-semibold text-sm">Error:</p>
              <p className="text-sm">{errorMessage}</p>
            </div>
          </div>
        )}

        {/* Step 1: Welcome & Safety Note */}
        {currentStep === 1 && (
          <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 space-y-6 shadow-sm">
            <div className="flex items-center gap-3 border-b border-slate-100 pb-4">
              <div className="w-10 h-10 rounded-xl bg-amber-100 flex items-center justify-center text-amber-700">
                <ShieldAlert className="w-6 h-6" />
              </div>
              <div>
                <h2 className="text-xl font-bold text-navy-900">Before You Begin</h2>
                <p className="text-xs text-slate-500">Academic Disclaimer &amp; Boundaries</p>
              </div>
            </div>

            <Disclaimer variant="banner" />

            <div className="space-y-3 text-slate-700 text-sm leading-relaxed">
              <p>
                Please review and understand how this educational prototype works:
              </p>
              <ul className="list-disc pl-5 space-y-1.5 text-slate-600">
                <li>
                  <strong>Not a Medical Diagnosis:</strong> This system uses a machine-learning model trained on a publicly available academic dataset. It does not provide medical consultations or diagnosis.
                </li>
                <li>
                  <strong>No Prescription or Treatments:</strong> We do not prescribe medicines, dosages, home remedies, or therapies.
                </li>
                <li>
                  <strong>Zero Server Storage:</strong> Your entered symptoms are processed solely in-memory during inference and are never saved to a server database.
                </li>
                <li>
                  <strong>Seek Immediate Emergency Care:</strong> If you or someone around you has severe chest pain, sudden paralysis, difficulty breathing, or loss of consciousness, immediately dial <strong>112</strong>.
                </li>
              </ul>
            </div>

            {/* Quick Demo Previews */}
            <div className="pt-2 border-t border-slate-100">
              <div className="flex items-center justify-between mb-3">
                <p className="text-xs font-bold text-slate-500 uppercase tracking-wider">
                  Quick Start with Demo Data
                </p>
                <span className="text-xs text-brand-600 font-medium">Dataset Scenarios</span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {DEMO_CASES.map((demo) => (
                  <button
                    key={demo.id}
                    type="button"
                    onClick={() => handleLoadDemo(demo.symptoms)}
                    className="text-left p-3 rounded-xl border border-slate-200 hover:border-brand-300 hover:bg-brand-50/50 transition-all text-sm"
                  >
                    <div className="font-semibold text-navy-900 text-xs">{demo.title}</div>
                    <div className="text-slate-500 text-xs mt-0.5">{demo.description}</div>
                  </button>
                ))}
              </div>
            </div>

            <div className="flex justify-end pt-4">
              <button
                type="button"
                onClick={() => setCurrentStep(2)}
                className="btn-primary"
              >
                <span>I Understand &mdash; Continue</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {/* Step 2: Select Symptoms */}
        {currentStep === 2 && (
          <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 space-y-6 shadow-sm">
            <div className="flex items-center justify-between border-b border-slate-100 pb-4">
              <div>
                <h2 className="text-xl font-bold text-navy-900">Select Symptoms</h2>
                <p className="text-xs text-slate-500">
                  Search or browse across anatomical and physiological categories
                </p>
              </div>
              <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-brand-50 text-brand-700 border border-brand-200">
                {selectedSymptoms.length} Selected
              </span>
            </div>

            {/* Selected symptom chips */}
            {selectedSymptoms.length > 0 && (
              <SymptomChips
                symptoms={selectedSymptoms}
                onRemove={handleToggleSymptom}
                onClearAll={handleClearAll}
              />
            )}

            {/* Symptom Search component */}
            <SymptomSearch
              selectedSymptoms={selectedSymptoms}
              onSymptomToggle={handleToggleSymptom}
              onClearAll={handleClearAll}
            />

            {/* Hint if fewer than 2 symptoms */}
            {selectedSymptoms.length === 1 && (
              <div className="p-3 bg-blue-50 border border-blue-200 rounded-xl text-xs text-blue-800">
                <strong>Tip:</strong> Selecting 2 to 5 symptoms provides richer pattern matching against the 41 academic disease classes.
              </div>
            )}

            <div className="flex items-center justify-between pt-4 border-t border-slate-100">
              <button
                type="button"
                onClick={() => setCurrentStep(1)}
                className="btn-secondary"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Back</span>
              </button>

              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => setCurrentStep(3)}
                  className="btn-secondary"
                >
                  <MessageSquare className="w-4 h-4" />
                  <span>Add Free Text</span>
                </button>
                <button
                  type="button"
                  onClick={() => setCurrentStep(4)}
                  disabled={selectedSymptoms.length === 0}
                  className="btn-primary"
                >
                  <span>Review &amp; Analyze</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Step 3: Natural Language Input (Optional) */}
        {currentStep === 3 && (
          <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 space-y-6 shadow-sm">
            <div className="flex items-center justify-between border-b border-slate-100 pb-4">
              <div>
                <h2 className="text-xl font-bold text-navy-900">
                  Describe in Your Own Words (Optional)
                </h2>
                <p className="text-xs text-slate-500">
                  Local offline symptom phrase extractor &mdash; zero external AI APIs used
                </p>
              </div>
              <Sparkles className="w-5 h-5 text-brand-500" />
            </div>

            <div className="space-y-3">
              <label htmlFor="symptom-text" className="block text-sm font-medium text-slate-700">
                Enter your symptoms in plain English:
              </label>
              <textarea
                id="symptom-text"
                rows={4}
                value={freeText}
                onChange={(e) => setFreeText(e.target.value)}
                placeholder="Example: I have a high fever, terrible headache, shivering and body pain since yesterday..."
                className="w-full p-4 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-brand-500 text-sm leading-relaxed"
              />
              <div className="flex items-center justify-between">
                <p className="text-xs text-slate-400">
                  Conservative phrase mapping detects standard clinical synonyms.
                </p>
                <button
                  type="button"
                  onClick={handleExtractFromText}
                  disabled={!freeText.trim()}
                  className="btn-secondary text-xs py-1.5"
                >
                  <Sparkles className="w-3.5 h-3.5 text-brand-600" />
                  <span>Extract Symptoms</span>
                </button>
              </div>
            </div>

            {/* Detected Symptoms from Free Text */}
            {detectedFromText.length > 0 && (
              <div className="p-4 bg-teal-50 border border-teal-200 rounded-xl space-y-3">
                <div className="flex items-center justify-between">
                  <p className="text-sm font-bold text-teal-900">
                    Detected Symptoms ({detectedFromText.length})
                  </p>
                  <button
                    type="button"
                    onClick={handleConfirmAllDetected}
                    className="text-xs font-semibold text-teal-700 hover:text-teal-900 underline"
                  >
                    Add All
                  </button>
                </div>
                <p className="text-xs text-teal-700">
                  Click a symptom below to confirm adding it to your selection:
                </p>
                <div className="flex flex-wrap gap-2">
                  {detectedFromText.map((symptom) => (
                    <button
                      key={symptom}
                      type="button"
                      onClick={() => handleConfirmDetected(symptom)}
                      className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-semibold bg-white text-teal-800 border border-teal-300 hover:bg-teal-100 transition-colors"
                    >
                      <ListPlus className="w-3.5 h-3.5" />
                      <span>{symptom.replace(/_/g, ' ')}</span>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Currently selected symptoms */}
            {selectedSymptoms.length > 0 && (
              <div className="pt-2">
                <SymptomChips
                  symptoms={selectedSymptoms}
                  onRemove={handleToggleSymptom}
                  onClearAll={handleClearAll}
                  label="Confirmed symptoms for analysis"
                />
              </div>
            )}

            <div className="flex items-center justify-between pt-4 border-t border-slate-100">
              <button
                type="button"
                onClick={() => setCurrentStep(2)}
                className="btn-secondary"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Back to Selector</span>
              </button>

              <button
                type="button"
                onClick={() => setCurrentStep(4)}
                disabled={selectedSymptoms.length === 0}
                className="btn-primary"
              >
                <span>Review &amp; Analyze</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {/* Step 4: Review Selected Symptoms & Analyze */}
        {currentStep === 4 && (
          <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 space-y-6 shadow-sm">
            <div className="flex items-center justify-between border-b border-slate-100 pb-4">
              <div>
                <h2 className="text-xl font-bold text-navy-900">Review &amp; Analyze</h2>
                <p className="text-xs text-slate-500">
                  Confirm your inputs before submitting to the machine learning classifier
                </p>
              </div>
              <span className="text-xs bg-slate-100 text-slate-600 px-3 py-1 rounded-full font-mono">
                Model v1.0.0
              </span>
            </div>

            <div className="space-y-4">
              <div className="p-4 rounded-xl bg-slate-50 border border-slate-100">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-sm font-bold text-navy-900">
                    Active Symptoms ({selectedSymptoms.length})
                  </span>
                  <button
                    type="button"
                    onClick={() => setCurrentStep(2)}
                    className="text-xs text-brand-600 hover:text-brand-800 font-semibold"
                  >
                    Edit Symptoms
                  </button>
                </div>
                <div className="flex flex-wrap gap-2">
                  {selectedSymptoms.map((s) => (
                    <span
                      key={s}
                      className="px-3 py-1 rounded-full text-xs font-medium bg-brand-50 text-brand-700 border border-brand-200 capitalize"
                    >
                      {s.replace(/_/g, ' ')}
                    </span>
                  ))}
                </div>
              </div>

              {freeText.trim() && (
                <div className="p-4 rounded-xl bg-slate-50 border border-slate-100">
                  <span className="text-xs font-bold text-slate-500 uppercase tracking-wider block mb-1">
                    Free-Text Description Provided
                  </span>
                  <p className="text-xs text-slate-600 italic">&ldquo;{freeText.trim()}&rdquo;</p>
                </div>
              )}

              <div className="p-4 rounded-xl bg-amber-50 border border-amber-200 text-xs text-amber-800 space-y-1.5">
                <p className="font-bold">Important Notice Prior to Analysis:</p>
                <p>
                  Predicted matches are statistical rankings derived from pattern coefficients in an academic dataset. They do not confirm or rule out conditions.
                </p>
              </div>
            </div>

            <div className="flex items-center justify-between pt-4 border-t border-slate-100">
              <button
                type="button"
                onClick={() => setCurrentStep(2)}
                className="btn-secondary"
                disabled={loading}
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Modify Selection</span>
              </button>

              <button
                type="button"
                onClick={handleAnalyze}
                disabled={loading || selectedSymptoms.length === 0}
                className="btn-primary min-w-[180px]"
              >
                {loading ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>Analyzing Pattern...</span>
                  </>
                ) : (
                  <>
                    <Sparkles className="w-4 h-4" />
                    <span>Analyze Symptoms</span>
                  </>
                )}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
