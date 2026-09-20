import fs from 'fs';
import path from 'path';
import Link from 'next/link';
import { BarChart3, Database, Cpu, BookOpen, ArrowRight, ShieldAlert, Award } from 'lucide-react';
import { ModelMetrics } from '@/components/ModelMetrics';
import { Disclaimer } from '@/components/Disclaimer';
import { ModelData } from '@/lib/types';

export default function ModelLabPage() {
  const modelPath = path.join(process.cwd(), 'model', 'model.json');
  let modelData: ModelData | null = null;
  let benchmarkResults: Record<string, { accuracy: number; macroPrecision: number; macroRecall: number; macroF1: number; weightedF1: number }> | null = null;

  try {
    if (fs.existsSync(modelPath)) {
      const raw = fs.readFileSync(modelPath, 'utf-8');
      const parsed = JSON.parse(raw);
      modelData = parsed;
      benchmarkResults = parsed.benchmarkResults || null;
    }
  } catch (e) {
    console.error('Error loading model.json in ModelLabPage:', e);
  }

  return (
    <div className="min-h-screen bg-slate-50 py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Header */}
        <div className="space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-brand-100 text-brand-800 text-xs font-semibold uppercase tracking-wider">
            Academic Demonstration &bull; Viva Presentation
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-navy-900 tracking-tight flex items-center gap-3">
            <BarChart3 className="w-8 h-8 text-brand-600" />
            <span>Model Lab &amp; Evaluation Metrics</span>
          </h1>
          <p className="text-slate-600 text-sm sm:text-base max-w-3xl">
            Complete technical transparency for faculty review, viva defense, and grading. Inspect the machine-learning pipeline, evaluation metrics on the held-out test split, and cross-algorithm benchmarking.
          </p>
        </div>

        {/* Disclaimer Banner */}
        <Disclaimer variant="banner" />

        {modelData ? (
          <div className="space-y-8">
            {/* Interactive Model Metrics Component */}
            <div className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-sm space-y-6">
              <div className="flex items-center justify-between border-b border-slate-100 pb-4">
                <div>
                  <h2 className="text-xl font-bold text-navy-900">
                    Production Model: {modelData.modelType}
                  </h2>
                  <p className="text-xs text-slate-500">
                    Evaluated on held-out stratified 20% test partition ({modelData.trainingMetadata.testSize} records)
                  </p>
                </div>
                <span className="px-3 py-1 rounded-full bg-green-50 text-green-700 border border-green-200 text-xs font-bold">
                  Verified Artifact
                </span>
              </div>

              <ModelMetrics
                metrics={modelData.metrics}
                metadata={modelData.trainingMetadata}
                modelType={modelData.modelType}
                modelVersion={modelData.modelVersion}
                generatedAt={modelData.generatedAt}
              />
            </div>

            {/* Benchmark Comparison Across Algorithms */}
            {benchmarkResults && (
              <div className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-sm space-y-4">
                <div className="border-b border-slate-100 pb-4">
                  <h3 className="text-lg font-bold text-navy-900">
                    Offline Model Benchmark Comparison
                  </h3>
                  <p className="text-xs text-slate-500">
                    Performance comparison across candidate classification architectures trained on identical 80/20 stratified splits
                  </p>
                </div>

                <div className="overflow-x-auto rounded-xl border border-slate-200">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="bg-slate-50 border-b border-slate-200 text-xs font-semibold text-slate-600 uppercase">
                        <th className="px-4 py-3 text-left">Algorithm</th>
                        <th className="px-4 py-3 text-right">Accuracy</th>
                        <th className="px-4 py-3 text-right">Macro Precision</th>
                        <th className="px-4 py-3 text-right">Macro Recall</th>
                        <th className="px-4 py-3 text-right">Macro F1</th>
                        <th className="px-4 py-3 text-right">Role</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {Object.entries(benchmarkResults).map(([algo, res]) => (
                        <tr key={algo} className={algo.includes('Production') ? 'bg-brand-50/40 font-medium' : 'hover:bg-slate-50'}>
                          <td className="px-4 py-3 text-navy-900">
                            {algo}
                          </td>
                          <td className="px-4 py-3 text-right text-brand-600 font-semibold">
                            {(res.accuracy * 100).toFixed(2)}%
                          </td>
                          <td className="px-4 py-3 text-right text-slate-700">
                            {(res.macroPrecision * 100).toFixed(2)}%
                          </td>
                          <td className="px-4 py-3 text-right text-slate-700">
                            {(res.macroRecall * 100).toFixed(2)}%
                          </td>
                          <td className="px-4 py-3 text-right text-teal-600 font-bold">
                            {(res.macroF1 * 100).toFixed(2)}%
                          </td>
                          <td className="px-4 py-3 text-right">
                            <span className={`px-2 py-0.5 rounded-full text-xs ${
                              algo.includes('Production')
                                ? 'bg-brand-100 text-brand-800 font-bold'
                                : 'bg-slate-100 text-slate-600'
                            }`}>
                              {algo.includes('Production') ? 'Production' : 'Benchmark'}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                <div className="p-4 bg-slate-50 rounded-xl text-xs text-slate-600 space-y-1">
                  <p className="font-bold text-slate-800">Why Multiclass Logistic Regression was selected for Production:</p>
                  <p>
                    1. <strong>Explainability:</strong> Direct linear relationship between input symptom features and disease logits through learned coefficients enables exact symptom contribution rankings.
                  </p>
                  <p>
                    2. <strong>Zero-Dependency Portability:</strong> Scikit-learn trained coefficients and intercepts are serialized into a lightweight JSON artifact (&lt; 200KB) and executed in pure TypeScript at runtime.
                  </p>
                  <p>
                    3. <strong>Academic Defensibility:</strong> Well-studied mathematical formulation (multinomial log-odds with L2 regularization) that is straightforward to explain during a college viva examination.
                  </p>
                </div>
              </div>
            )}

            {/* Preprocessing and Dataset Notes */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm space-y-3">
                <div className="flex items-center gap-2 text-brand-600">
                  <Database className="w-5 h-5" />
                  <h3 className="font-bold text-navy-900 text-base">Dataset Profile &amp; Deduplication</h3>
                </div>
                <div className="space-y-2 text-xs text-slate-600">
                  <p>&bull; <strong>Total Samples:</strong> {modelData.trainingMetadata.datasetRecords} records</p>
                  <p>&bull; <strong>Unique Symptom Configurations:</strong> {modelData.trainingMetadata.datasetUniqueRecords} rows</p>
                  <p>&bull; <strong>Duplicate Rows:</strong> {modelData.trainingMetadata.datasetRecords - modelData.trainingMetadata.datasetUniqueRecords} rows (93.8% repeated disease profiles)</p>
                  <p>&bull; <strong>Symptom Feature Count:</strong> {modelData.trainingMetadata.numSymptoms} binary features</p>
                  <p>&bull; <strong>Target Classes:</strong> {modelData.trainingMetadata.numClasses} balanced disease categories (120 records per class)</p>
                </div>
              </div>

              <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm space-y-3">
                <div className="flex items-center gap-2 text-teal-600">
                  <Cpu className="w-5 h-5" />
                  <h3 className="font-bold text-navy-900 text-base">Mathematical Formulation</h3>
                </div>
                <div className="space-y-2 text-xs text-slate-600">
                  <p>&bull; <strong>Logit Computation:</strong> <code>{'z_k = b_k + ∑ W_{kj} · x_j'}</code></p>
                  <p>&bull; <strong>Softmax Function:</strong> <code>{'P(Y = k | x) = exp(z_k) / ∑ exp(z_m)'}</code></p>
                  <p>&bull; <strong>Regularization:</strong> Ridge / L2 penalty (<code>C = 1.0</code>) to prevent extreme coefficient growth</p>
                  <p>&bull; <strong>Feature Contributions:</strong> <code>{'C_{kj} = W_{kj} · x_j'}</code> represents exact positive symptom evidence</p>
                </div>
              </div>
            </div>
          </div>
        ) : (
          <div className="bg-white rounded-2xl border border-slate-200 p-12 text-center space-y-4">
            <p className="text-slate-600 text-sm">
              Model artifact not found. Run <code className="bg-slate-100 px-2 py-1 rounded font-mono">npm run train</code> to generate <code className="font-mono">model/model.json</code>.
            </p>
          </div>
        )}

        {/* Documentation Links */}
        <div className="bg-gradient-to-r from-navy-900 to-brand-950 text-white rounded-2xl p-6 sm:p-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="space-y-1">
            <h4 className="font-bold text-base">Preparing for Viva or Academic Grading?</h4>
            <p className="text-slate-300 text-xs sm:text-sm">
              Review our comprehensive Model Card, Architecture specification, and Viva Q&amp;A guide.
            </p>
          </div>
          <div className="flex gap-3">
            <Link
              href="/how-it-works"
              className="btn-primary text-xs whitespace-nowrap"
            >
              How It Works &rarr;
            </Link>
            <Link
              href="/about"
              className="btn-secondary text-xs whitespace-nowrap bg-white/10 text-white border-white/20 hover:bg-white/20"
            >
              About Project
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
