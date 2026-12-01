import { processConfig } from '../../config/process.config';
import { AnimatedHeading } from '../ui/AnimatedHeading';
import { Mini3DObject } from '../3d/Mini3DObject';

export function ProcessTimeline() {
  return (
    <section id="process" className="py-20 md:py-28">
      <div className="container-studio">
        <div className="mb-14">
          <span className="font-mono-tech text-xs uppercase tracking-widest text-[var(--primary)]">
            [ 03 — PROCESS ]
          </span>
          <AnimatedHeading
            as="h2"
            lines={['From Your Idea.', 'To Something Extraordinary.']}
            className="section-headline font-bold mt-3 text-[var(--text-primary)]"
          />
        </div>

        <div className="relative grid grid-cols-1 md:grid-cols-3 gap-8">
          <div
            className="hidden md:block absolute top-12 left-10 right-10 h-[2px] bg-[var(--border)]"
            aria-hidden="true"
          />

          {processConfig.map((item) => (
            <div
              key={item.step}
              className="relative rounded-[var(--radius-large)] border border-[var(--border)] bg-white p-7 sm:p-8"
            >
              <div className="flex items-center justify-between mb-6">
                <span className="inline-flex items-center justify-center w-11 h-11 rounded-full bg-[var(--primary)] text-white font-mono-tech text-sm font-semibold">
                  {item.step}
                </span>
                <Mini3DObject shape={item.shape} color="#1A2FFB" className="w-16 h-16" />
              </div>

              <h3 className="font-display text-2xl font-bold text-[var(--text-primary)]">
                {item.title}
              </h3>
              <p className="mt-3 text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
