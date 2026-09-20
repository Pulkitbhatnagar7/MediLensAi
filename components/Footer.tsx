import Link from 'next/link';
import { Activity, PhoneCall, ExternalLink, AlertTriangle } from 'lucide-react';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-slate-900 text-slate-300 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-2.5 mb-3">
              <div className="w-8 h-8 rounded-lg bg-brand-600 flex items-center justify-center">
                <Activity className="w-5 h-5 text-white" />
              </div>
              <span className="font-bold text-white text-lg">MediLens AI</span>
            </div>
            <p className="text-slate-400 text-sm leading-relaxed mb-4 max-w-sm">
              An educational machine-learning web application for symptom screening
              and explainable disease prediction. Built as a college final-year ML
              project.
            </p>
            <div className="flex items-start gap-2 bg-amber-900/30 border border-amber-700/40 rounded-xl p-3">
              <AlertTriangle className="w-4 h-4 text-amber-400 mt-0.5 flex-shrink-0" />
              <p className="text-amber-300 text-xs leading-relaxed">
                <strong>Not a medical diagnosis tool.</strong> This application is
                an educational machine-learning prototype and is not a medical
                diagnostic service. Always consult a qualified healthcare
                professional.
              </p>
            </div>
          </div>

          {/* Explore links */}
          <div>
            <h3 className="text-white font-semibold text-sm mb-4 uppercase tracking-wider">
              Explore
            </h3>
            <ul className="space-y-2.5">
              {[
                { href: '/predict', label: 'Symptom Check' },
                { href: '/diseases', label: 'Disease Library' },
                { href: '/model', label: 'Model Lab' },
                { href: '/how-it-works', label: 'How It Works' },
                { href: '/history', label: 'History' },
              ].map(({ href, label }) => (
                <li key={href}>
                  <Link
                    href={href}
                    className="text-slate-400 hover:text-white text-sm transition-colors"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Info + Emergency */}
          <div>
            <h3 className="text-white font-semibold text-sm mb-4 uppercase tracking-wider">
              Info
            </h3>
            <ul className="space-y-2.5 mb-6">
              {[
                { href: '/about', label: 'About' },
                { href: '/privacy', label: 'Privacy' },
              ].map(({ href, label }) => (
                <li key={href}>
                  <Link
                    href={href}
                    className="text-slate-400 hover:text-white text-sm transition-colors"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>

            <div className="space-y-2">
              <h3 className="text-white font-semibold text-sm mb-3 uppercase tracking-wider">
                Emergency
              </h3>
              <a
                href="tel:112"
                className="flex items-center gap-2 text-red-400 hover:text-red-300 text-sm font-semibold transition-colors"
              >
                <PhoneCall className="w-4 h-4" />
                India Emergency: 112
              </a>
              <a
                href="https://esanjeevaniopd.in"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 text-teal-400 hover:text-teal-300 text-sm transition-colors"
              >
                <ExternalLink className="w-3.5 h-3.5" />
                eSanjeevani Telemedicine
              </a>
              <p className="text-slate-600 text-xs">
                External — Official Govt. Service
              </p>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-10 pt-6 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-slate-500 text-xs text-center">
            &copy; {year} MediLens AI — Educational Healthcare ML Project. This
            is an academic prototype, not a clinical tool.
          </p>
          <p className="text-slate-600 text-xs">
            Built with Next.js, TypeScript &amp; Scikit-learn
          </p>
        </div>
      </div>
    </footer>
  );
}
