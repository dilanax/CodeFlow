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
            ? 'bg-white/80 backdrop-blur-xl border-b border-[var(--border)]/70 shadow-[0_8px_30px_rgba(26,47,251,0.06)] py-3'
            : 'bg-white/40 backdrop-blur-md border-b border-white/40 py-4'
        }`}
      >
        <div className="container-studio flex items-center justify-between gap-4">
          <a
            href="#hero"
            className="group flex items-center gap-3 focus:outline-none"
          >
            <div className="relative h-12 w-12 sm:h-14 sm:w-14 rounded-xl bg-gradient-to-tr from-[#1A2FFB] via-[#00C2FF] to-[#A855F7] p-[1.5px] shadow-sm transition-transform duration-300 group-hover:scale-105">
              <div className="h-full w-full rounded-[10px] bg-white overflow-hidden flex items-center justify-center">
                <img
                  src="/logo.jpg"
                  alt={siteConfig.brandName}
                  className="h-full w-full object-cover object-center scale-[1.65]"
                />
              </div>
            </div>
            <div className="flex flex-col">
              <span className="font-display text-xl font-bold tracking-tight text-[var(--text-primary)] leading-none">
                {siteConfig.brandName}
              </span>
              <span className="hidden sm:block font-mono-tech text-[10px] uppercase tracking-[0.18em] text-[var(--text-secondary)] mt-1">
                Software Solutions
              </span>
            </div>
          </a>

          <nav
            className="hidden md:flex items-center gap-1 rounded-full bg-white/75 backdrop-blur-md border border-[var(--border)]/80 px-2 py-1.5 shadow-sm"
            aria-label="Primary"
          >
            {siteConfig.navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="px-4 py-1.5 rounded-full text-sm font-medium text-[var(--text-secondary)] hover:text-[#1A2FFB] hover:bg-[#1A2FFB]/8 transition-all"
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
              className="hidden sm:inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-[#1A2FFB] via-[#2563EB] to-[#7C3AED] hover:opacity-95 text-white px-5 py-2.5 text-sm font-semibold shadow-md shadow-[#1A2FFB]/20 transition-all"
            >
              <span>Let&apos;s Talk</span>
              <ArrowUpRight className="w-4 h-4" />
            </MagneticButton>

            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-label="Open navigation menu"
              className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-full border border-[var(--border)] bg-white/90 text-[var(--text-primary)] shadow-sm"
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
              <span className="flex items-center gap-3 font-display text-2xl font-bold">
                <span className="h-12 w-12 rounded-xl bg-white overflow-hidden flex items-center justify-center">
                  <img
                    src="/logo.jpg"
                    alt={siteConfig.brandName}
                    className="h-full w-full object-cover object-center scale-[1.65]"
                  />
                </span>
                <span>{siteConfig.brandName}</span>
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
