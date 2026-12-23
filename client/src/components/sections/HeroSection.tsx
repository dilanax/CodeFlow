import { lazy, Suspense } from 'react';
import { ArrowRight, Compass } from 'lucide-react';
import { AnimatedHeading } from '../ui/AnimatedHeading';
import { MagneticButton } from '../ui/MagneticButton';
import { analyticsService } from '../../services/analytics.service';

const LazyHeroScene = lazy(() =>
  import('../3d/HeroScene').then((m) => ({ default: m.HeroScene }))
);

export function HeroSection() {
  return (
    <section
      id="hero"
      className="relative min-h-screen lg:h-dvh pt-28 pb-12 lg:pt-28 lg:pb-10 flex items-center overflow-hidden bg-gradient-to-b from-slate-50 via-white to-slate-100/70"
    >
      {/* Subtle ambient light blobs */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -left-24 h-96 w-96 rounded-full bg-[#1A2FFB]/10 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 right-0 h-[28rem] w-[28rem] rounded-full bg-cyan-400/10 blur-3xl"
      />

      <div className="container-studio relative z-10 w-full grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-6 items-center">
        <div className="lg:col-span-6">
          <AnimatedHeading
            as="h1"
            lines={['Precision Digital', 'Systems for Growth.']}
            className="hero-headline font-bold text-slate-900"
          />

          <p className="mt-5 max-w-xl text-base sm:text-lg text-slate-600 leading-relaxed">
            We engineer high-converting websites, custom web applications, and scalable IT
            solutions tailored for ambitious businesses across every industry.
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-3.5">
            <MagneticButton
              href="#contact"
              onClick={() => {
                document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                analyticsService.track('ConsultationClick', { source: 'hero_primary' });
              }}
              className="animate-float-btn inline-flex items-center justify-center gap-2.5 rounded-full bg-[#1A2FFB] hover:bg-[#1425CC] text-white px-7 py-3.5 text-sm font-semibold shadow-md shadow-[#1A2FFB]/25 transition-all duration-200 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1A2FFB] focus-visible:ring-offset-2"
            >
              <span>Start a Project</span>
              <ArrowRight className="w-4 h-4" />
            </MagneticButton>

            <a
              href="#services"
              onClick={(e) => {
                e.preventDefault();
                document.getElementById('services')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
              }}
              className="inline-flex items-center justify-center gap-2 rounded-full border border-slate-200 bg-white/90 hover:bg-slate-50 text-slate-900 px-6 py-3.5 text-sm font-semibold shadow-sm transition-all duration-200 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1A2FFB] focus-visible:ring-offset-2"
            >
              <Compass className="w-4 h-4 text-[#1A2FFB]" />
              <span>Explore Services</span>
            </a>
          </div>
        </div>

        <div className="lg:col-span-6 h-[320px] sm:h-[400px] lg:h-[500px] relative">
          <Suspense
            fallback={
              <div className="w-full h-full flex items-center justify-center">
                <div className="w-48 h-48 rounded-full bg-slate-200/70 animate-pulse" />
              </div>
            }
          >
            <LazyHeroScene />
          </Suspense>
        </div>
      </div>
    </section>
  );
}
