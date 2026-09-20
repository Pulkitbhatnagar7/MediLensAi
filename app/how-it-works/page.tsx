import Link from 'next/link';
import {
  ArrowDown,
  ArrowRight,
  Brain,
  Cpu,
  Search,
  SlidersHorizontal,
  Layers,
  ShieldAlert,
  FileCheck,
  HelpCircle,
  Activity,
} from 'lucide-react';
import { Disclaimer } from '@/components/Disclaimer';

export default function HowItWorksPage() {
  const pipelineSteps = [
    {
      step: 1,
      title: 'User Symptom Input',
      desc: 'The user selects symptoms from a categorized 132-symptom library or enters a plain-English text description.',
      icon: Search,
      badge: 'Step 1: Input',
    },
    {
      step: 2,
      title: 'Normalization & Alias Resolution',
      desc: 'Symptom strings are cleaned (lowercased, trimmed, underscore normalized) and matched against known clinical aliases (e.g., "high temperature" → high fever).',
      icon: SlidersHorizontal,
      badge: 'Step 2: Preprocessing',
    },
    {
      step: 3,
      title: 'Binary Feature Vector Encoding',
      desc: 'A 132-dimensional binary vector is constructed: 1 if the symptom is active/selected, 0 if absent.',
      icon: Layers,
      badge: 'Step 3: Feature Engineering',
    },
    {
      step: 4,
      title: 'Logistic Regression & Softmax Inference',
      desc: 'A dot product between the 132-dim feature vector and the learned weight matrix W is computed. The softmax function calculates a relative score distribution across all 41 diseases.',
      icon: Brain,
      badge: 'Step 4: ML Inference',
    },
    {
      step: 5,
      title: 'Emergency Red-Flag Evaluation',
      desc: 'Before ordinary results are emphasized, the safety engine checks for critical combinations (e.g., chest pain + breathlessness) and triggers emergency alerts (112 India).',
      icon: ShieldAlert,
      badge: 'Step 5: Safety Guardrails',
    },
    {
      step: 6,
      title: 'Explainable AI & Result Synthesis',
      desc: 'The top 3 disease candidates are extracted, and positive coefficient contributions identify which specific symptoms drove each prediction.',
      icon: FileCheck,
      badge: 'Step 6: Explainability',
    },
  ];

  return (
    <div className="min-h-screen bg-slate-50 py-10">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        {/* Header */}
        <div className="space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-brand-100 text-brand-800 text-xs font-semibold uppercase tracking-wider">
            Architecture &amp; Algorithm Walkthrough
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-navy-900 tracking-tight">
            How MediLens AI Works
          </h1>
          <p className="text-slate-600 text-sm sm:text-base max-w-3xl">
            An end-to-end technical guide explaining how symptoms are transformed into mathematical features, classified by a supervised learning model, and interpreted with explainable AI techniques.
          </p>
        </div>

        {/* Disclaimer */}
        <Disclaimer variant="inline" />

        {/* Visual Pipeline Flowchart */}
        <div className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-sm space-y-6">
          <div className="border-b border-slate-100 pb-4">
            <h2 className="text-xl font-bold text-navy-900">The 6-Stage Prediction Pipeline</h2>
            <p className="text-xs text-slate-500">
              Deterministic, transparent, and client-verifiable pipeline executing in Next.js
            </p>
          </div>

          <div className="space-y-4">
            {pipelineSteps.map((item, idx) => {
              const Icon = item.icon;
              return (
                <div key={item.step} className="relative">
                  <div className="p-5 rounded-2xl border border-slate-200 hover:border-brand-300 hover:bg-brand-50/30 transition-all flex flex-col sm:flex-row items-start gap-4">
                    <div className="w-12 h-12 rounded-xl bg-brand-50 border border-brand-200 flex items-center justify-center text-brand-600 flex-shrink-0">
                      <Icon className="w-6 h-6" />
                    </div>
                    <div className="space-y-1 flex-1">
                      <div className="flex items-center gap-2">
                        <span className="px-2 py-0.5 rounded text-xs font-mono font-bold bg-slate-100 text-slate-700">
                          {item.badge}
                        </span>
                        <h3 className="font-bold text-navy-900 text-base">{item.title}</h3>
                      </div>
                      <p className="text-slate-600 text-sm leading-relaxed">{item.desc}</p>
                    </div>
                  </div>

                  {idx < pipelineSteps.length - 1 && (
                    <div className="flex justify-center my-1.5 text-slate-300">
                      <ArrowDown className="w-5 h-5 animate-bounce" />
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Explaining Logistic Regression in College-Level Language */}
        <div className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-sm space-y-6">
          <div className="border-b border-slate-100 pb-4">
            <h2 className="text-xl font-bold text-navy-900">
              Understanding Multiclass Logistic Regression
            </h2>
            <p className="text-xs text-slate-500">
              A foundational supervised classification algorithm for linear decision boundaries
            </p>
          </div>

          <div className="space-y-4 text-sm text-slate-700 leading-relaxed">
            <p>
              In college computer science and data science curricula, <strong>Logistic Regression</strong> is often introduced as a binary classifier using the sigmoid function. For <strong>MediLens AI</strong>, we extend this to the <strong>Multinomial (Softmax) formulation</strong> across 41 distinct disease classes.
            </p>

            <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200 space-y-3 font-mono text-xs">
              <p className="font-bold text-slate-900 font-sans text-sm">The Mathematical Mechanics:</p>
              <div className="p-3 bg-white rounded-xl border border-slate-200 text-slate-800">
                {'1. Linear Logit: z_k = b_k + W_{k,1} × x_1 + W_{k,2} × x_2 + ... + W_{k,132} × x_{132}'}
              </div>
              <div className="p-3 bg-white rounded-xl border border-slate-200 text-slate-800">
                {'2. Softmax Probability: P(Disease = k) = exp(z_k) / ∑ exp(z_m)'}
              </div>
              <div className="p-3 bg-white rounded-xl border border-slate-200 text-slate-800">
                {'3. Feature Contribution: Contribution(symptom j to disease k) = W_{k,j} × x_j'}
              </div>
            </div>

            <h3 className="font-bold text-navy-900 text-base pt-2">Step-by-Step Example</h3>
            <p>
              Suppose a student tests the system by selecting four symptoms:
              <br />
              <code className="bg-slate-100 px-2 py-0.5 rounded text-xs font-mono font-bold text-slate-800">
                [&apos;stomach_pain&apos;, &apos;acidity&apos;, &apos;ulcers_on_tongue&apos;, &apos;vomiting&apos;]
              </code>
            </p>
            <ol className="list-decimal pl-5 space-y-2 text-slate-600">
              <li>
                <strong>Encoding:</strong> A 132-element vector is generated where the indices for these 4 symptoms are set to <strong>1</strong>, and all other 128 indices are set to <strong>0</strong>.
              </li>
              <li>
                <strong>Matrix Multiplication:</strong> For each of the 41 classes, the model sums the weights corresponding to these 4 symptoms plus the class bias intercept.
              </li>
              <li>
                <strong>Softmax Normalization:</strong> The exponential values are divided by the total sum so that all 41 scores sum exactly to 1.0 (100%).
              </li>
              <li>
                <strong>Top 3 Ranking:</strong> The diseases with the highest scores (e.g. GERD) are returned at the top of the list.
              </li>
              <li>
                <strong>Explainability:</strong> The symptoms with the highest positive weights for that disease are highlighted as the primary contributing factors.
              </li>
            </ol>
          </div>
        </div>

        {/* Why ML Does NOT Replace Doctors */}
        <div className="bg-amber-50 border border-amber-300 rounded-3xl p-6 sm:p-8 space-y-3 text-amber-900">
          <div className="flex items-center gap-2">
            <ShieldAlert className="w-5 h-5 text-amber-700" />
            <h3 className="text-lg font-bold">Why Machine Learning Cannot Replace a Physician</h3>
          </div>
          <p className="text-xs sm:text-sm leading-relaxed text-amber-800">
            Machine learning models recognize statistical correlations in tabular data. However, clinical medicine requires:
          </p>
          <ul className="list-disc pl-5 text-xs sm:text-sm space-y-1 text-amber-800">
            <li>Physical examinations (auscultation, palpation, vital signs).</li>
            <li>Laboratory assays (blood counts, cultures, metabolic panels, imaging).</li>
            <li>Detailed patient history (timeline, onset, comorbidities, medication history).</li>
            <li>Holistic clinical intuition and human judgment that pure mathematical algorithms lack.</li>
          </ul>
          <p className="text-xs text-amber-700 font-semibold pt-1">
            MediLens AI is strictly an educational tool for learning machine learning concepts, not a clinical diagnostic system.
          </p>
        </div>

        {/* CTA */}
        <div className="pt-4 flex justify-between items-center">
          <Link href="/model" className="btn-secondary text-sm">
            &larr; View Model Lab
          </Link>
          <Link href="/predict" className="btn-primary text-sm">
            Try the Symptom Checker &rarr;
          </Link>
        </div>
      </div>
    </div>
  );
}
