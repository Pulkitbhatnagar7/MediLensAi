'use client';

import { useState } from 'react';
import { Download, Loader2 } from 'lucide-react';
import { PredictionResult } from '@/lib/types';
import { formatDate, formatScore } from '@/lib/utils';

interface PdfReportButtonProps {
  result: PredictionResult;
  className?: string;
}

export function PdfReportButton({ result, className }: PdfReportButtonProps) {
  const [generating, setGenerating] = useState(false);

  const generatePdf = async () => {
    setGenerating(true);
    try {
      // Dynamic import to avoid SSR issues
      const { default: jsPDF } = await import('jspdf');
      const doc = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4' });
      const pageWidth = doc.internal.pageSize.getWidth();
      const margin = 20;
      const contentWidth = pageWidth - margin * 2;
      let y = margin;

      const addText = (text: string, opts: { size?: number; bold?: boolean; color?: [number, number, number]; align?: 'left' | 'center' | 'right' } = {}) => {
        doc.setFontSize(opts.size || 11);
        doc.setFont('helvetica', opts.bold ? 'bold' : 'normal');
        if (opts.color) doc.setTextColor(...opts.color);
        else doc.setTextColor(30, 30, 30);
        doc.text(text, opts.align === 'center' ? pageWidth / 2 : margin, y, { align: opts.align || 'left' });
      };

      const newLine = (space = 6) => { y += space; };
      const checkPage = (needed = 15) => {
        if (y + needed > 280) { doc.addPage(); y = margin; }
      };

      // Header
      doc.setFillColor(36, 120, 226);
      doc.rect(0, 0, pageWidth, 35, 'F');
      doc.setFontSize(20); doc.setFont('helvetica', 'bold'); doc.setTextColor(255, 255, 255);
      doc.text('MediLens AI', pageWidth / 2, 14, { align: 'center' });
      doc.setFontSize(10); doc.setFont('helvetica', 'normal');
      doc.text('Educational Symptom Analysis', pageWidth / 2, 22, { align: 'center' });
      doc.text('Not a medical diagnosis — for educational purposes only', pageWidth / 2, 29, { align: 'center' });
      y = 45;

      // Date and model info
      addText(`Date: ${formatDate(result.timestamp)}`, { size: 9, color: [100, 116, 139] });
      newLine(5);
      addText(`Model Version: ${result.modelVersion}`, { size: 9, color: [100, 116, 139] });
      newLine(5);
      addText(`Prediction ID: ${result.predictionId}`, { size: 9, color: [100, 116, 139] });
      newLine(10);

      // Emergency warning
      if (result.emergencyWarning) {
        doc.setFillColor(254, 226, 226);
        doc.roundedRect(margin, y, contentWidth, 20, 3, 3, 'F');
        doc.setFontSize(10); doc.setFont('helvetica', 'bold'); doc.setTextColor(185, 28, 28);
        doc.text('⚠ POTENTIAL EMERGENCY WARNING', margin + 4, y + 7);
        doc.setFont('helvetica', 'normal'); doc.setFontSize(9);
        doc.text('Seek urgent medical care. Call India Emergency: 112', margin + 4, y + 14);
        y += 26;
      }

      // Disclaimer box
      doc.setFillColor(255, 251, 235);
      doc.roundedRect(margin, y, contentWidth, 18, 3, 3, 'F');
      doc.setFontSize(9); doc.setFont('helvetica', 'bold'); doc.setTextColor(146, 64, 14);
      doc.text('IMPORTANT DISCLAIMER', margin + 4, y + 6);
      doc.setFont('helvetica', 'normal');
      doc.text('This is an educational ML screening tool. Results are NOT a medical diagnosis.', margin + 4, y + 12);
      doc.text('Consult a qualified healthcare professional for proper evaluation.', margin + 4, y + 17);
      y += 24;

      // Selected symptoms
      checkPage(30);
      addText('Selected Symptoms', { size: 13, bold: true, color: [15, 23, 42] });
      newLine(7);
      if (result.selectedSymptoms.length > 0) {
        const sympText = result.selectedSymptoms.map(s => s.replace(/_/g, ' ')).join(', ');
        const lines = doc.splitTextToSize(sympText, contentWidth);
        doc.setFontSize(10); doc.setFont('helvetica', 'normal'); doc.setTextColor(51, 65, 85);
        doc.text(lines, margin, y);
        y += lines.length * 5 + 4;
      } else {
        addText('No symptoms recorded.', { size: 10, color: [100, 116, 139] });
        newLine(8);
      }

      // Divider
      doc.setDrawColor(226, 232, 240); doc.line(margin, y, margin + contentWidth, y); newLine(6);

      // Top matches
      checkPage(20);
      addText('Top Possible Matches (Model-Based)', { size: 13, bold: true, color: [15, 23, 42] });
      newLine(7);
      addText('Results are educational model-generated possible matches. Similar symptoms can occur in many conditions.', { size: 9, color: [100, 116, 139] });
      newLine(8);

      result.topMatches.forEach((match, i) => {
        checkPage(35);
        doc.setFillColor(
          i === 0 ? 239 : i === 1 ? 240 : 248,
          i === 0 ? 246 : i === 1 ? 253 : 250,
          i === 0 ? 255 : i === 1 ? 250 : 252
        );
        doc.roundedRect(margin, y, contentWidth, 30, 3, 3, 'F');
        doc.setFontSize(11); doc.setFont('helvetica', 'bold'); doc.setTextColor(15, 23, 42);
        doc.text(`${i + 1}. ${match.disease}`, margin + 4, y + 8);
        doc.setFontSize(10); doc.setFont('helvetica', 'normal'); doc.setTextColor(36, 120, 226);
        doc.text(`Model Match: ${formatScore(match.score)}%`, margin + 4, y + 15);
        doc.setFontSize(9); doc.setTextColor(100, 116, 139);
        if (match.importantSymptoms.length > 0) {
          doc.text(`Key symptoms: ${match.importantSymptoms.slice(0, 4).join(', ')}`, margin + 4, y + 22);
        }
        doc.setFontSize(8); doc.setTextColor(146, 64, 14);
        doc.text('Possible match only — not a confirmed diagnosis', margin + 4, y + 28);
        y += 36;
      });

      // Footer
      doc.setFillColor(248, 250, 252);
      doc.rect(0, 275, pageWidth, 22, 'F');
      doc.setFontSize(8); doc.setFont('helvetica', 'normal'); doc.setTextColor(148, 163, 184);
      doc.text('MediLens AI — Educational ML Project. Not a medical diagnostic service.', pageWidth / 2, 282, { align: 'center' });
      doc.text('For emergencies in India, call 112.', pageWidth / 2, 288, { align: 'center' });

      // Save
      const filename = `medilens-report-${new Date().toISOString().slice(0, 10)}.pdf`;
      doc.save(filename);
    } catch (err) {
      console.error('PDF generation failed:', err);
      alert('Could not generate PDF. Please try again.');
    } finally {
      setGenerating(false);
    }
  };

  return (
    <button
      onClick={generatePdf}
      disabled={generating}
      className={`inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-brand-600 text-white font-medium text-sm hover:bg-brand-700 active:bg-brand-800 transition-colors disabled:opacity-50 disabled:cursor-not-allowed ${className || ''}`}
    >
      {generating ? (
        <><Loader2 className="w-4 h-4 animate-spin" /> Generating PDF...</>
      ) : (
        <><Download className="w-4 h-4" /> Download PDF Report</>
      )}
    </button>
  );
}
