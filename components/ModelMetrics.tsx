'use client';

import { ModelMetrics as ModelMetricsType, TrainingMetadata } from '@/lib/types';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

interface ModelMetricsProps {
  metrics: ModelMetricsType;
  metadata: TrainingMetadata;
  modelType: string;
  modelVersion: string;
  generatedAt: string;
}

export function ModelMetrics({ metrics, metadata, modelType, modelVersion, generatedAt }: ModelMetricsProps) {
  const mainMetrics = [
    { label: 'Accuracy', value: metrics.accuracy, color: '#2478e2' },
    { label: 'Macro Precision', value: metrics.macroPrecision, color: '#02a293' },
    { label: 'Macro Recall', value: metrics.macroRecall, color: '#8b5cf6' },
    { label: 'Macro F1', value: metrics.macroF1, color: '#f59e0b' },
    { label: 'Weighted F1', value: metrics.weightedF1, color: '#10b981' },
  ];

  const perClassData = Object.entries(metrics.perClassF1 || {}).map(([cls, f1]) => ({
    name: cls.length > 18 ? cls.slice(0, 16) + '…' : cls,
    f1: parseFloat((f1 * 100).toFixed(1)),
  })).sort((a, b) => b.f1 - a.f1);

  return (
    <div className="space-y-6">
      {/* Metadata */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
        {[
          { label: 'Model Type', value: modelType },
          { label: 'Version', value: modelVersion },
          { label: 'Dataset Records', value: metadata.datasetRecords?.toLocaleString() || 'N/A' },
          { label: 'Unique Records', value: metadata.datasetUniqueRecords?.toLocaleString() || 'N/A' },
          { label: 'Disease Classes', value: metadata.numClasses },
          { label: 'Symptom Features', value: metadata.numSymptoms },
          { label: 'Training Split', value: `${(metadata.trainSplit * 100).toFixed(0)}%` },
          { label: 'Test Split', value: `${(metadata.testSplit * 100).toFixed(0)}%` },
          { label: 'Random Seed', value: metadata.randomSeed },
          { label: 'Generated', value: generatedAt ? new Date(generatedAt).toLocaleDateString('en-IN') : 'N/A' },
        ].map(({ label, value }) => (
          <div key={label} className="bg-slate-50 rounded-xl p-3 border border-slate-100">
            <p className="text-xs text-slate-500 mb-1">{label}</p>
            <p className="font-semibold text-navy-900 text-sm">{String(value)}</p>
          </div>
        ))}
      </div>

      {/* Main metrics */}
      <div>
        <h3 className="font-semibold text-slate-800 mb-3">Overall Metrics (on held-out test set)</h3>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
          {mainMetrics.map(({ label, value, color }) => (
            <div key={label} className="bg-white rounded-xl border border-slate-200 p-4 text-center">
              <p className="text-xs text-slate-500 mb-1">{label}</p>
              <p className="text-2xl font-bold" style={{ color }}>
                {(value * 100).toFixed(1)}%
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Per-class F1 chart */}
      {perClassData.length > 0 && (
        <div>
          <h3 className="font-semibold text-slate-800 mb-3">Per-Class F1 Score</h3>
          <div className="h-96">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={perClassData}
                layout="vertical"
                margin={{ top: 0, right: 50, left: 10, bottom: 0 }}
              >
                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" horizontal={false} />
                <XAxis type="number" domain={[0, 100]} tick={{ fontSize: 10, fill: '#94a3b8' }} tickLine={false} axisLine={false} unit="%" />
                <YAxis type="category" dataKey="name" tick={{ fontSize: 10, fill: '#475569' }} tickLine={false} axisLine={false} width={150} />
                <Tooltip formatter={(value: any) => [`${value}%`, 'F1 Score']} />
                <Bar dataKey="f1" fill="#2478e2" radius={[0, 4, 4, 0]} maxBarSize={20} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      )}

      <p className="text-xs text-slate-400 italic">
        These metrics describe performance on the academic dataset and should not be interpreted as clinical accuracy.
      </p>
    </div>
  );
}
