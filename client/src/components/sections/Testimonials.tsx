import { testimonialsConfig } from '../../config/testimonials.config';

export function Testimonials() {
  if (testimonialsConfig.length === 0) {
    return null;
  }

  return (
    <section className="py-20 md:py-28 bg-white border-t border-[var(--border)]">
      <div className="container-studio">
        <span className="font-mono-tech text-xs uppercase tracking-widest text-[var(--primary)]">
          [ CLIENT FEEDBACK ]
        </span>
        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
          {testimonialsConfig.map((item) => (
            <blockquote
              key={item.id}
              className="rounded-[var(--radius-large)] border border-[var(--border)] p-8 bg-[var(--background)]"
            >
              <p className="text-lg text-[var(--text-primary)] leading-relaxed">
                &ldquo;{item.quote}&rdquo;
              </p>
              <footer className="mt-6 text-sm">
                <strong className="block text-[var(--text-primary)]">
                  {item.clientName}
                </strong>
                <span className="text-[var(--text-secondary)]">
                  {item.businessName} — {item.projectRef}
                </span>
              </footer>
            </blockquote>
          ))}
        </div>
      </div>
    </section>
  );
}
