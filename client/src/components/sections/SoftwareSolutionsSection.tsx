import {
  Tv,
  PlayCircle,
  Palette,
  Music,
  FileSpreadsheet,
  Monitor,
  Download,
  Layers,
  Briefcase,
  Workflow,
  Wifi,
  Sparkles,
  KeyRound,
  Disc,
  Headphones,
  Laptop,
  CheckCircle2,
  RefreshCw,
  ShieldCheck,
  ArrowRight,
} from 'lucide-react';
import { AnimatedHeading } from '../ui/AnimatedHeading';

const SOFTWARE_ITEMS = [
  { label: 'Free TV + Movie Package', icon: Tv, color: 'text-blue-600 bg-blue-50' },
  { label: 'YouTube Premium Pro', icon: PlayCircle, color: 'text-red-600 bg-red-50' },
  { label: 'Canva Pro', icon: Palette, color: 'text-cyan-600 bg-cyan-50' },
  { label: 'YouTube Music Pro', icon: Music, color: 'text-rose-600 bg-rose-50' },
  { label: 'Office 365', icon: FileSpreadsheet, color: 'text-orange-600 bg-orange-50' },
  { label: 'Windows 10 / 11 Pro', icon: Monitor, color: 'text-indigo-600 bg-indigo-50' },
  { label: 'IDM Activation', icon: Download, color: 'text-emerald-600 bg-emerald-50' },
  { label: 'Adobe Apps', icon: Layers, color: 'text-violet-600 bg-violet-50' },
  { label: 'Office 2016 / 2019 / 2021 / 2024', icon: FileSpreadsheet, color: 'text-blue-600 bg-blue-50' },
  { label: 'Microsoft Project Pro', icon: Briefcase, color: 'text-teal-600 bg-teal-50' },
  { label: 'Microsoft Visio Pro', icon: Workflow, color: 'text-sky-600 bg-sky-50' },
  { label: 'Free Data Plans (100GB 6 Months)', icon: Wifi, color: 'text-purple-600 bg-purple-50' },
  { label: 'Other Services', icon: Sparkles, color: 'text-amber-600 bg-amber-50' },
];

const OFFICE_BENEFITS = [
  { label: 'Genuine License Key', icon: KeyRound },
  { label: 'Free Genuine Software', icon: Disc },
  { label: 'Installation & Activation Support', icon: Headphones },
  { label: 'Lifetime Genuine Activation', icon: Laptop },
  { label: '100% Genuine Official Office License', icon: CheckCircle2 },
  { label: 'Official Updates & Full Features', icon: RefreshCw },
  { label: 'Safe & Secure — No Crack / No Patch', icon: ShieldCheck },
  { label: 'Compatible with Windows Laptop / PC', icon: Monitor },
];

const OFFICE_APPS = [
  'Word',
  'Excel',
  'PowerPoint',
  'Outlook',
  'OneNote',
  'OneDrive',
  'Access',
  'Publisher',
];

export function SoftwareSolutionsSection() {
  const scrollToContact = () => {
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section id="software-solutions" className="py-20 md:py-28 bg-slate-50/70 border-t border-[var(--border)]">
      <div className="container-studio">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <span className="font-mono-tech text-xs uppercase tracking-widest text-[var(--primary)]">
              [ SOFTWARE SOLUTIONS ]
            </span>
            <AnimatedHeading
              as="h2"
              lines={['Genuine Software', '& Digital Tools.']}
              className="section-headline font-bold mt-3 text-slate-900"
            />
          </div>
          <p className="max-w-md text-sm sm:text-base text-slate-600">
            Official licenses, productivity suites, and digital packages with full installation
            and activation support.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-start">
          {/* Left: Software & Digital Catalog */}
          <div className="lg:col-span-7 rounded-[var(--radius-large)] border border-slate-200/80 bg-white p-6 sm:p-8 shadow-sm">
            <h3 className="font-display text-xl sm:text-2xl font-bold text-slate-900 mb-5">
              Available Software &amp; Packages
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {SOFTWARE_ITEMS.map((item) => {
                const Icon = item.icon;
                return (
                  <button
                    key={item.label}
                    type="button"
                    onClick={scrollToContact}
                    className="group flex items-center gap-3 rounded-xl border border-slate-200/80 bg-slate-50/60 hover:bg-white hover:border-blue-300 px-3.5 py-3 text-left transition-all duration-200 hover:-translate-y-0.5 hover:shadow-sm"
                  >
                    <span className={`inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg ${item.color}`}>
                      <Icon className="h-4.5 w-4.5" />
                    </span>
                    <span className="text-sm font-semibold text-slate-800 group-hover:text-blue-700 transition-colors">
                      {item.label}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right: 100% Genuine Microsoft Office Highlight (Prices Hidden) */}
          <div className="lg:col-span-5 rounded-[var(--radius-large)] border border-blue-200/80 bg-white p-6 sm:p-8 shadow-sm">
            <div className="inline-flex items-center gap-2 rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700 mb-4">
              <ShieldCheck className="h-3.5 w-3.5" />
              <span>100% Genuine Microsoft Office</span>
            </div>

            <h3 className="font-display text-xl sm:text-2xl font-bold text-slate-900">
              Official Office Suite
            </h3>
            <p className="mt-1.5 text-sm text-slate-600">
              Genuine software + official license key + step-by-step guideline.
            </p>

            {/* Versions (no prices) */}
            <div className="mt-4 flex flex-wrap gap-2">
              {['Office 2016', 'Office 2019', 'Office 2021', 'Office 2024'].map((ver) => (
                <span
                  key={ver}
                  className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-xs font-semibold text-slate-700"
                >
                  {ver}
                </span>
              ))}
            </div>

            {/* Benefits */}
            <ul className="mt-5 space-y-2.5">
              {OFFICE_BENEFITS.map((benefit) => {
                const Icon = benefit.icon;
                return (
                  <li key={benefit.label} className="flex items-center gap-2.5 text-sm text-slate-700">
                    <Icon className="h-4 w-4 shrink-0 text-blue-600" />
                    <span>{benefit.label}</span>
                  </li>
                );
              })}
            </ul>

            {/* Included Apps */}
            <div className="mt-5 pt-4 border-t border-slate-200/80">
              <p className="text-xs font-mono-tech uppercase tracking-wider text-slate-500 mb-2">
                Included Apps
              </p>
              <div className="flex flex-wrap gap-1.5">
                {OFFICE_APPS.map((app) => (
                  <span
                    key={app}
                    className="rounded-md bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-700"
                  >
                    {app}
                  </span>
                ))}
              </div>
            </div>

            <button
              type="button"
              onClick={scrollToContact}
              className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 text-sm font-semibold shadow-sm shadow-blue-600/25 transition-all duration-200 hover:-translate-y-0.5"
            >
              <span>Request Software</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
