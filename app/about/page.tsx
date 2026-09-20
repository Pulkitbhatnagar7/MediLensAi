import Link from 'next/link';
import {
  GraduationCap,
  BookOpen,
  Code,
  Shield,
  HeartHandshake,
  ExternalLink,
  Cpu,
  Layers,
  PhoneCall,
  Activity,
} from 'lucide-react';
import { Disclaimer } from '@/components/Disclaimer';

export default function AboutPage() {
  const references = [
    {
      title: 'World Health Organization (WHO)',
      desc: 'Ethics and Governance of Artificial Intelligence for Health: Guidance on autonomy, transparency, and accountability.',
      url: 'https://www.who.int/publications/i/item/9789240029200',
    },
    {
      title: 'Government of India Emergency Response Support System (ERSS)',
      desc: 'National single emergency number 112 initiative by the Ministry of Home Affairs, Government of India.',
      url: 'https://112.gov.in',
    },
    {
      title: 'eSanjeevani National Telemedicine Service',
      desc: 'Ministry of Health and Family Welfare (MoHFW), Govt of India national citizen telemedicine portal.',
      url: 'https://esanjeevaniopd.in',
    },
    {
      title: 'NHS (National Health Service) Clinical Pathways',
      desc: 'UK emergency red-flag identification criteria and symptom triage categorization principles.',
      url: 'https://www.nhs.uk/conditions/',
    },
    {
      title: 'Mayo Clinic Health Information',
      desc: 'Clinical symptom definitions and symptom-disease correlation reference standards.',
      url: 'https://www.mayoclinic.org/symptoms',
    },
    {
      title: 'Columbia University / NYP Hospital Medical Records Research',
      desc: 'Foundation research dataset on disease-symptom associations in public academic domains.',
      url: 'https://www.kaggle.com/datasets/itachi9604/disease-symptom-description-dataset',
    },
  ];

  return (
    <div className="min-h-screen bg-slate-50 py-10">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        {/* Header */}
        <div className="space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-brand-100 text-brand-800 text-xs font-semibold uppercase tracking-wider">
            Academic Project Documentation
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-navy-900 tracking-tight flex items-center gap-3">
            <GraduationCap className="w-8 h-8 text-brand-600" />
            <span>About MediLens AI</span>
          </h1>
          <p className="text-slate-600 text-sm sm:text-base max-w-3xl">
            A final-year engineering capstone project demonstrating explainable machine learning, privacy-first healthcare software architecture, and responsible AI guardrails.
          </p>
        </div>

        {/* Disclaimer */}
        <Disclaimer variant="inline" />

        {/* Project Objectives & Motivation */}
        <div className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-sm space-y-6">
          <div className="border-b border-slate-100 pb-4">
            <h2 className="text-xl font-bold text-navy-900">Project Overview &amp; Motivation</h2>
            <p className="text-xs text-slate-500">Problem Statement &amp; Academic Scope</p>
          </div>

          <div className="space-y-4 text-sm text-slate-700 leading-relaxed">
            <p>
              Many users today turn to internet search engines when experiencing symptoms, frequently encountering inaccurate medical misinformation, exaggerated worst-case scenarios, or unverified treatments. Conversely, black-box AI chatbots often hallucinate medical advice without clinical validation or emergency warnings.
            </p>
            <p>
              <strong>MediLens AI</strong> was built to explore a responsible, educational alternative:
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
              <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-1.5">
                <span className="font-bold text-navy-900 text-xs uppercase tracking-wide">1. Transparency</span>
                <p className="text-xs text-slate-600">
                  Every prediction shows mathematical coefficient evidence explaining exactly why the model reached that ranking.
                </p>
              </div>
              <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-1.5">
                <span className="font-bold text-navy-900 text-xs uppercase tracking-wide">2. Safety Guardrails</span>
                <p className="text-xs text-slate-600">
                  Deterministic emergency checks alert users to critical warning signs prior to showing ordinary statistical predictions.
                </p>
              </div>
              <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-1.5">
                <span className="font-bold text-navy-900 text-xs uppercase tracking-wide">3. Zero Data Stored</span>
                <p className="text-xs text-slate-600">
                  Personal health data is never saved on backend databases or sold to advertising brokers.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Tech Stack */}
        <div className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-sm space-y-6">
          <div className="border-b border-slate-100 pb-4">
            <h2 className="text-xl font-bold text-navy-900">Technology Stack &amp; Architecture</h2>
            <p className="text-xs text-slate-500">Production and Development Frameworks</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-2">
              <Code className="w-5 h-5 text-brand-600" />
              <h3 className="font-bold text-navy-900 text-sm">Frontend</h3>
              <p className="text-xs text-slate-600">Next.js 14 (App Router), React 18, TypeScript, Tailwind CSS, Lucide Icons</p>
            </div>

            <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-2">
              <Cpu className="w-5 h-5 text-teal-600" />
              <h3 className="font-bold text-navy-900 text-sm">Serverless Backend</h3>
              <p className="text-xs text-slate-600">Next.js Route Handlers, Zod schema validation, Node.js runtime on Vercel/Netlify</p>
            </div>

            <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-2">
              <Layers className="w-5 h-5 text-purple-600" />
              <h3 className="font-bold text-navy-900 text-sm">Machine Learning</h3>
              <p className="text-xs text-slate-600">Python 3.14, NumPy, SciPy, scikit-learn, JSON model artifact export</p>
            </div>

            <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-2">
              <Activity className="w-5 h-5 text-amber-600" />
              <h3 className="font-bold text-navy-900 text-sm">Visualization &amp; PDF</h3>
              <p className="text-xs text-slate-600">Recharts for responsive graphs, jsPDF for client-side offline PDF generation</p>
            </div>
          </div>
        </div>

        {/* Responsible AI & Ethics */}
        <div className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-sm space-y-6">
          <div className="border-b border-slate-100 pb-4">
            <h2 className="text-xl font-bold text-navy-900">Responsible AI &amp; Ethical Principles</h2>
            <p className="text-xs text-slate-500">Alignment with WHO Guidance on AI for Health</p>
          </div>

          <div className="space-y-4 text-xs sm:text-sm text-slate-700 leading-relaxed">
            <div className="flex items-start gap-3">
              <Shield className="w-5 h-5 text-brand-600 flex-shrink-0 mt-0.5" />
              <div>
                <strong className="text-navy-900">1. Protecting Human Autonomy:</strong>
                <p className="text-slate-600">
                  The model never presents itself as an authority or definitive diagnostician. It frames results strictly as &ldquo;Possible Matches&rdquo; and guides users toward licensed medical professionals.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <HeartHandshake className="w-5 h-5 text-teal-600 flex-shrink-0 mt-0.5" />
              <div>
                <strong className="text-navy-900">2. Transparency &amp; Explainability:</strong>
                <p className="text-slate-600">
                  Unlike black-box deep learning architectures, every prediction discloses which exact symptom features contributed positive weight to the top classifications.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <BookOpen className="w-5 h-5 text-purple-600 flex-shrink-0 mt-0.5" />
              <div>
                <strong className="text-navy-900">3. Acknowledging Dataset Limitations:</strong>
                <p className="text-slate-600">
                  We openly document that the training dataset has 4,616 duplicate patterns across 41 classes. We report holdout accuracy transparently without claiming real-world clinical validation.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* External References */}
        <div className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-sm space-y-6">
          <div className="border-b border-slate-100 pb-4">
            <h2 className="text-xl font-bold text-navy-900">Authoritative Academic References</h2>
            <p className="text-xs text-slate-500">
              Guidance, datasets, and national emergency standards referenced during research and design
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {references.map((ref) => (
              <a
                key={ref.title}
                href={ref.url}
                target="_blank"
                rel="noopener noreferrer"
                className="p-4 rounded-2xl border border-slate-200 hover:border-brand-300 hover:bg-slate-50/50 transition-all space-y-1.5 group"
              >
                <div className="flex items-center justify-between">
                  <h3 className="font-bold text-navy-900 text-sm group-hover:text-brand-600 transition-colors">
                    {ref.title}
                  </h3>
                  <ExternalLink className="w-3.5 h-3.5 text-slate-400 group-hover:text-brand-600" />
                </div>
                <p className="text-xs text-slate-600 leading-relaxed">{ref.desc}</p>
              </a>
            ))}
          </div>
        </div>

        {/* Quick Links */}
        <div className="pt-4 flex flex-wrap justify-between items-center gap-4">
          <Link href="/privacy" className="text-xs font-semibold text-slate-600 hover:text-brand-600">
            Read Privacy Policy &rarr;
          </Link>
          <Link href="/predict" className="btn-primary text-sm">
            Launch Symptom Checker &rarr;
          </Link>
        </div>
      </div>
    </div>
  );
}

