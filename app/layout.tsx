import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

export const metadata: Metadata = {
  title: {
    default: 'MediLens AI — Educational Disease Screening',
    template: '%s | MediLens AI',
  },
  description:
    'An academic machine-learning web application for educational symptom screening and explainable disease prediction. Not a medical diagnosis tool.',
  keywords: [
    'machine learning',
    'symptom checker',
    'educational',
    'disease prediction',
    'academic project',
    'logistic regression',
  ],
  authors: [{ name: 'MediLens AI — College ML Project' }],
  robots: 'noindex, nofollow', // academic project — prevent medical advice search indexing
  openGraph: {
    title: 'MediLens AI — Educational Disease Screening',
    description:
      'Academic ML-based symptom screening. Educational use only. Not a medical diagnosis.',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="min-h-screen flex flex-col bg-slate-50">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}

