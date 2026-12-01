import { lazy, Suspense } from 'react';
import { ArrowRight } from 'lucide-react';
import { AnimatedHeading } from '../ui/AnimatedHeading';
import { MagneticButton } from '../ui/MagneticButton';
import { WhatsAppButton } from '../ui/WhatsAppButton';
import { analyticsService } from '../../services/analytics.service';

const LazyHeroScene = lazy(() =>
  import('../3d/HeroScene').then((m) => ({ default: m.HeroScene }))
);

export function HeroSection() {
  return (
    <section
      id="hero"
      className="relative min-h-[92vh] pt-28 pb-16 md:pt-32 md:pb-20 flex items-center overflow-hidden"
    >
      <div className="container-studio w-full grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-6 items-center">
        <div className="lg:col-span-7 relative z-10">
          <div className="inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-white/80 px-3.5 py-1.5 mb-6">
            <span className="w-2 h-2 rounded-full bg-[var(--primary)]" />
            <span className="font-mono-tech text-xs uppercase tracking-wider text-[var(--text-secondary)]">
              Digital Studio • Web • Software • AI
            </span>
          </div>

          <AnimatedHeading
            as="h1"
            lines={['Beyond Ordinary.', 'Built for Tomorrow.']}
            className="hero-headline font-bold text-[var(--text-primary)]"
          />

          <p className="mt-6 max-w-xl text-base sm:text-lg text-[var(--text-secondary)] leading-relaxed">
            I design and develop powerful websites, custom software and intelligent
            digital solutions that help ambitious businesses grow.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <MagneticButton
              href="#contact"
              onClick={() =>
                analyticsService.track('ConsultationClick', { source: 'hero_primary' })
              }
              className="inline-flex items-center justify-center gap-2.5 rounded-full bg-[var(--primary)] hover:bg-[var(--primary-hover)] text-white px-7 py-4 text-sm font-semibold transition-colors"
            >
              <span>Start Your Project</span>
              <ArrowRight className="w-4 h-4" />
            </MagneticButton>

            <WhatsAppButton source="hero_secondary" className="px-7 py-4" />
          </div>
        </div>

        <div className="lg:col-span-5 h-[360px] sm:h-[440px] lg:h-[560px] relative">
          <Suspense
            fallback={
              <div className="w-full h-full flex items-center justify-center">
                <div className="w-48 h-48 rounded-full bg-[var(--surface)] animate-pulse" />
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
