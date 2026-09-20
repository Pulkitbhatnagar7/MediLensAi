'use client';

import { useState, useMemo } from 'react';
import Link from 'next/link';
import { Search, BookOpen, ExternalLink, ArrowRight, X, AlertCircle } from 'lucide-react';
import { DISEASE_INFO, DiseaseInfo } from '@/lib/data/diseaseInfo';
import { Disclaimer } from '@/components/Disclaimer';

export default function DiseasesPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedLetter, setSelectedLetter] = useState<string | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  const categories = ['All', 'General', 'Respiratory', 'Digestive', 'Neurological', 'Skin', 'Musculoskeletal', 'Cardiovascular', 'Urinary'];
  const alphabet = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('');

  const filteredDiseases = useMemo(() => {
    return DISEASE_INFO.filter((item) => {
      const matchesSearch =
        searchQuery === '' ||
        item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.commonSymptoms.some((s) => s.toLowerCase().includes(searchQuery.toLowerCase()));

      const matchesLetter =
        selectedLetter === null || item.name.toUpperCase().startsWith(selectedLetter);

      const matchesCategory =
        selectedCategory === 'All' || item.generalCategory === selectedCategory;

      return matchesSearch && matchesLetter && matchesCategory;
    });
  }, [searchQuery, selectedLetter, selectedCategory]);

  return (
    <div className="min-h-screen bg-slate-50 py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Header */}
        <div className="space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-brand-100 text-brand-800 text-xs font-semibold uppercase tracking-wider">
            Dataset Knowledge Base
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-navy-900 tracking-tight flex items-center gap-3">
            <BookOpen className="w-8 h-8 text-brand-600" />
            <span>Disease Library (41 Classes)</span>
          </h1>
          <p className="text-slate-600 text-sm sm:text-base max-w-3xl">
            Explore the 41 medical conditions represented in the academic training dataset. Associated symptoms listed are derived solely from training records and are not clinical definitions or medical advice.
          </p>
        </div>

        {/* Disclaimer */}
        <Disclaimer variant="inline" />

        {/* Search and Filters */}
        <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm space-y-4">
          {/* Search bar */}
          <div className="relative">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setSelectedLetter(null);
              }}
              placeholder="Search diseases or symptoms (e.g., Malaria, Dengue, cough, headache)..."
              className="w-full pl-10 pr-10 py-3 rounded-xl border border-slate-200 bg-white text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-brand-500 text-sm"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                className="absolute right-3.5 top-1/2 -translate-y-1/2 p-0.5 text-slate-400 hover:text-slate-600"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          {/* Category Pills */}
          <div className="flex flex-wrap gap-1.5">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
                  selectedCategory === cat
                    ? 'bg-brand-600 text-white shadow-sm'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Letter filter */}
          <div className="flex flex-wrap items-center gap-1 pt-1 border-t border-slate-100">
            <button
              type="button"
              onClick={() => setSelectedLetter(null)}
              className={`px-2 py-1 rounded text-xs font-semibold ${
                selectedLetter === null
                  ? 'bg-brand-600 text-white'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              All
            </button>
            {alphabet.map((letter) => (
              <button
                key={letter}
                type="button"
                onClick={() => setSelectedLetter(selectedLetter === letter ? null : letter)}
                className={`w-6 h-6 rounded text-xs font-medium flex items-center justify-center ${
                  selectedLetter === letter
                    ? 'bg-brand-600 text-white'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                {letter}
              </button>
            ))}
          </div>
        </div>

        {/* Results Count */}
        <div className="flex items-center justify-between text-xs text-slate-500">
          <span>
            Showing <strong>{filteredDiseases.length}</strong> of {DISEASE_INFO.length} disease classes
          </span>
          <span className="text-slate-400">Purely dataset-derived characteristics</span>
        </div>

        {/* Disease Cards Grid */}
        {filteredDiseases.length === 0 ? (
          <div className="bg-white rounded-2xl border border-slate-200 p-12 text-center">
            <p className="text-slate-500 text-sm">
              No diseases found matching &quot;{searchQuery || selectedLetter}&quot;. Try a different search term.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredDiseases.map((disease: DiseaseInfo) => (
              <div
                key={disease.slug}
                className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 flex flex-col justify-between hover:shadow-md transition-shadow"
              >
                <div className="space-y-3">
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="font-bold text-navy-900 text-lg leading-tight">
                      {disease.name}
                    </h3>
                    <span className="px-2.5 py-0.5 rounded-full text-xs font-medium bg-slate-100 text-slate-600 border border-slate-200 flex-shrink-0">
                      {disease.generalCategory}
                    </span>
                  </div>

                  <p className="text-xs text-slate-500 italic">
                    Appears in academic training dataset. Not a medical definition.
                  </p>

                  <div className="space-y-1.5 pt-2">
                    <p className="text-xs font-semibold text-slate-500 uppercase tracking-wide">
                      Common Dataset Symptoms:
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {disease.commonSymptoms.map((symp) => (
                        <span
                          key={symp}
                          className="px-2 py-0.5 rounded-md text-xs bg-slate-50 text-slate-700 border border-slate-200 capitalize"
                        >
                          {symp.replace(/_/g, ' ')}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="pt-4 mt-4 border-t border-slate-100 flex items-center justify-between text-xs">
                  <span className="text-slate-400">Class {DISEASE_INFO.findIndex((d) => d.slug === disease.slug) + 1} of 41</span>
                  <Link
                    href={`/predict`}
                    className="font-semibold text-brand-600 hover:text-brand-800 inline-flex items-center gap-1"
                  >
                    <span>Check symptoms</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

