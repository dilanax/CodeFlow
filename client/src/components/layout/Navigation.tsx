import { useState, useEffect } from 'react';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { siteConfig } from '../../config/site.config';
import { MagneticButton } from '../ui/MagneticButton';
import { analyticsService } from '../../services/analytics.service';

export function Navigation() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-40 transition-all duration-300 ${
          scrolled
            ? 'bg-[var(--background)]/85 backdrop-blur-md border-b border-[var(--border)]/70 py-3.5'
            : 'bg-transparent py-5'
        }`}
      >
        <div className="container-studio flex items-center justify-between">
          <a
            href="#hero"
            className="font-display text-2xl font-bold tracking-tight text-[var(--text-primary)]"
          >
            {siteConfig.brandName}
          </a>

          <nav className="hidden md:flex items-center gap-8" aria-label="Primary">
            {siteConfig.navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <MagneticButton
              href="#contact"
              onClick={() =>
                analyticsService.track('ConsultationClick', { source: 'navbar' })
              }
              className="hidden sm:inline-flex items-center gap-1.5 rounded-full bg-[var(--primary)] hover:bg-[var(--primary-hover)] text-white px-5 py-2.5 text-sm font-semibold transition-colors"
            >
              <span>Let&apos;s Talk</span>
              <ArrowUpRight className="w-4 h-4" />
            </MagneticButton>

            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-label="Open navigation menu"
              className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-full border border-[var(--border)] bg-white/80 text-[var(--text-primary)]"
            >
              <Menu className="w-5 h-5" />
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-50 bg-[var(--surface-dark)] text-white flex flex-col justify-between p-6"
          >
            <div className="flex items-center justify-between">
              <span className="font-display text-2xl font-bold">
                {siteConfig.brandName}
              </span>
              <button
                type="button"
                onClick={() => setMenuOpen(false)}
                aria-label="Close navigation menu"
                className="w-11 h-11 rounded-full border border-white/20 flex items-center justify-center"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <nav className="flex flex-col gap-4" aria-label="Mobile">
              {siteConfig.navLinks.map((link, idx) => (
                <motion.a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  initial={{ y: 24, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.06 * idx, duration: 0.35 }}
                  className="font-display text-4xl font-semibold tracking-tight hover:text-[var(--accent-lime)] transition-colors"
                >
                  {link.label}
                </motion.a>
              ))}
            </nav>

            <div className="pt-6 border-t border-white/15 flex items-center justify-between text-xs font-mono-tech text-white/60">
              <span>{siteConfig.email}</span>
              <span>DIGITAL STUDIO</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
