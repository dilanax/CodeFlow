import { AnimatedHeading } from '../ui/AnimatedHeading';

export function IntroSection() {
  return (
    <section className="py-20 md:py-28 bg-[var(--surface-dark)] text-white">
      <div className="container-studio">
        <div className="flex items-center justify-between border-b border-white/15 pb-5 mb-12">
          <span className="font-mono-tech text-xs uppercase tracking-widest text-[var(--accent-lime)]">
            [ 00 — PHILOSOPHY ]
          </span>
          <span className="font-mono-tech text-xs text-white/50">
            DESIGN × ENGINEERING × AI
          </span>
        </div>

        <AnimatedHeading
          as="h2"
          lines={[
            'Creative Thinking.',
            'Intelligent Engineering.',
            'Real Business Impact.',
          ]}
          className="section-headline font-bold max-w-5xl"
        />

        <div className="mt-12 grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
          <div className="md:col-span-5">
            <div className="h-[2px] w-20 bg-[var(--primary)] mb-4" />
            <p className="font-mono-tech text-xs uppercase tracking-wider text-white/60">
              Built for conversion, speed &amp; scale
            </p>
          </div>
          <p className="md:col-span-7 text-base sm:text-lg text-white/75 leading-relaxed">
            Every project combines sharp Swiss-inspired visual clarity, reliable
            full-stack software engineering, and practical artificial intelligence to
            solve real-world operational bottlenecks and turn visitors into paying
            customers.
          </p>
        </div>
      </div>
    </section>
  );
}
