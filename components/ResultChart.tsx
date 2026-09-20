'use client';

import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { DiseaseMatch } from '@/lib/types';
import { formatScore } from '@/lib/utils';

interface ResultChartProps {
  matches: DiseaseMatch[];
  className?: string;
}

const COLORS = ['#2478e2', '#02a293', '#64748b'];

const CustomTooltip = ({ active, payload }: { active?: boolean; payload?: Array<{ value: number; payload: { name: string } }> }) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-white border border-slate-200 rounded-xl shadow-lg px-4 py-2">
        <p className="font-semibold text-slate-800 text-sm">{payload[0].payload.name}</p>
        <p className="text-brand-600 text-sm">
          Model score: <strong>{formatScore(payload[0].value / 100)}%</strong>
        </p>
        <p className="text-xs text-slate-400 mt-0.5">Not a clinical probability</p>
      </div>
    );
  }
  return null;
};

export function ResultChart({ matches, className }: ResultChartProps) {
  const data = matches.map((m, i) => ({
    name: m.disease,
    shortName: m.disease.length > 20 ? m.disease.slice(0, 18) + '…' : m.disease,
    score: parseFloat(formatScore(m.score)),
    rank: i + 1,
  }));

  return (
    <div className={className}>
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-semibold text-slate-800">Model Score Comparison</h3>
      </div>
      <div className="h-48">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart
            data={data}
            layout="vertical"
            margin={{ top: 0, right: 50, left: 0, bottom: 0 }}
          >
            <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" horizontal={false} />
            <XAxis type="number" domain={[0, 100]} tick={{ fontSize: 11, fill: '#94a3b8' }} tickLine={false} axisLine={false} unit="%" />
            <YAxis type="category" dataKey="shortName" tick={{ fontSize: 11, fill: '#475569' }} tickLine={false} axisLine={false} width={130} />
            <Tooltip content={<CustomTooltip />} />
            <Bar dataKey="score" radius={[0, 6, 6, 0]} maxBarSize={28}>
              {data.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
      <p className="text-xs text-slate-400 text-center mt-2 italic">
        Relative model score — not a clinical probability
      </p>
    </div>
  );
}
