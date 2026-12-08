import { useState, useEffect, useRef } from 'react';
import { Menu, X, ArrowUpRight, ChevronDown } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { analyticsService } from '../../services/analytics.service';

interface NavLinkItem {
  label: string;
  href: string;
  hasDropdown?: boolean;
  dropdownItems?: Array<{ label: string; href: string; description: string }>;
}

const NAV_LINKS: NavLinkItem[] = [
  { label: 'Home', href: '/#hero' },
  { label: 'Services', href: '/#services' },
  { label: 'Work', href: '/#work' },
  { label: 'Process', href: '/#process' },
  { label: 'About', href: '/#hero' },
];

export function Navigation() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [resourcesOpen, setResourcesOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setResourcesOpen(false);
      }
    };
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setResourcesOpen(false);
        setMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleEscape);
    };
  }, []);

  const scrollToSection = (href: string) => {
    const hashIndex = href.indexOf('#');
    if (hashIndex !== -1) {
      const id = href.slice(hashIndex + 1);
      const target = document.getElementById(id);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        window.history.replaceState(null, '', `#${id}`);
        return true;
      }
    }
    return false;
  };

  const handleNavClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string,
    closeMobile = false
  ) => {
    if (scrollToSection(href)) {
      e.preventDefault();
    }
    if (closeMobile) {
      setMenuOpen(false);
    }
  };

  return (
    <header className="fixed top-4 inset-x-0 z-50 px-4 sm:px-6 pointer-events-none">
      <div
        className={`pointer-events-auto mx-auto max-w-6xl rounded-full backdrop-blur-md transition-all duration-300 ${
          scrolled
            ? 'bg-white/85 border border-slate-200/90 shadow-md shadow-slate-900/5'
            : 'bg-white/75 border border-slate-200/80 shadow-sm'
        }`}
      >
        <div className="flex items-center justify-between px-4 sm:px-6 py-2.5">
          {/* Left: Original Logo & Brand */}
          <a
            href="/#hero"
            onClick={(e) => handleNavClick(e, '/#hero')}
            className="group flex items-center gap-2.5 rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
          >
            <div className="h-10 w-10 sm:h-11 sm:w-11 rounded-full bg-gradient-to-tr from-[#1A2FFB] via-[#00C2FF] to-[#A855F7] p-[1.5px] shadow-sm transition-transform duration-300 group-hover:scale-105 shrink-0">
              <div className="h-full w-full rounded-full bg-white overflow-hidden flex items-center justify-center">
                <img
                  src="/logo.webp"
                  alt="KodeFlow"
                  className="h-full w-full object-cover object-center scale-[1.55]"
                />
              </div>
            </div>
            <span className="font-display text-xl sm:text-2xl font-extrabold tracking-tight text-slate-900">
              KodeFlow
            </span>
          </a>

          {/* Center: Minimal Navigation Links */}
          <nav className="hidden md:flex items-center gap-1" aria-label="Primary">
            {NAV_LINKS.map((link) =>
              link.hasDropdown ? (
                <div
                  key={link.label}
                  ref={dropdownRef}
                  className="relative"
                  onMouseEnter={() => setResourcesOpen(true)}
                  onMouseLeave={() => setResourcesOpen(false)}
                >
                  <button
                    type="button"
                    aria-expanded={resourcesOpen}
                    aria-haspopup="true"
                    onClick={() => setResourcesOpen((prev) => !prev)}
                    className="inline-flex items-center gap-1 rounded-full px-3.5 py-1.5 text-sm font-medium text-slate-600 hover:text-slate-950 hover:bg-slate-900/5 transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1A2FFB]"
                  >
                    <span>{link.label}</span>
                    <ChevronDown
                      className={`h-3.5 w-3.5 transition-transform duration-200 ${
                        resourcesOpen ? 'rotate-180 text-[#1A2FFB]' : ''
                      }`}
                    />
                  </button>

                  <AnimatePresence>
                    {resourcesOpen && (
                      <motion.div
                        initial={{ opacity: 0, y: 8, scale: 0.98 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 6, scale: 0.98 }}
                        transition={{ duration: 0.16, ease: 'easeOut' }}
                        className="absolute left-0 top-full mt-2 w-64 rounded-2xl bg-white/95 backdrop-blur-xl border border-slate-200/80 p-2 shadow-[0_16px_40px_rgba(15,23,42,0.12)]"
                      >
                        {link.dropdownItems?.map((item) => (
                          <a
                            key={item.label}
                            href={item.href}
                            onClick={() => setResourcesOpen(false)}
                            className="block rounded-xl px-3.5 py-2.5 transition-colors hover:bg-slate-100/80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1A2FFB]"
                          >
                            <div className="text-sm font-semibold text-slate-900">
                              {item.label}
                            </div>
                            <div className="text-xs text-slate-500 mt-0.5">
                              {item.description}
                            </div>
                          </a>
                        ))}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ) : (
                <a
                  key={link.label}
                  href={link.href}
                  onMouseEnter={() => scrollToSection(link.href)}
                  onClick={(e) => handleNavClick(e, link.href)}
                  className="rounded-full px-3.5 py-1.5 text-[15px] font-semibold text-slate-700 hover:text-slate-950 hover:bg-slate-900/5 transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1A2FFB]"
                >
                  {link.label}
                </a>
              )
            )}
          </nav>

          {/* Right: Contact link + Primary Start a Project CTA */}
          <div className="hidden md:flex items-center gap-4">
            <a
              href="/#contact"
              onMouseEnter={() => scrollToSection('/#contact')}
              onClick={(e) => handleNavClick(e, '/#contact')}
              className="text-[15px] font-semibold text-slate-700 hover:text-slate-950 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1A2FFB] rounded-full px-2 py-1"
            >
              Contact
            </a>
            <a
              href="/#contact"
              onClick={(e) => {
                handleNavClick(e, '/#contact');
                analyticsService.track('ConsultationClick', { source: 'navbar' });
              }}
              className="inline-flex items-center gap-1.5 rounded-full bg-blue-600 hover:bg-blue-700 px-5 py-2 text-sm font-semibold text-white shadow-sm shadow-blue-600/25 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md hover:shadow-blue-600/30 active:translate-y-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
            >
              <span>Start a Project</span>
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>

          {/* Mobile Hamburger Button */}
          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="md:hidden inline-flex h-10 w-10 items-center justify-center rounded-full border border-slate-200/80 bg-white/80 text-slate-900 transition-colors hover:bg-slate-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1A2FFB]"
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Glassmorphism Dropdown Drawer */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="mobile-nav-drawer"
            initial={{ opacity: 0, y: -10, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.98 }}
            transition={{ duration: 0.2, ease: 'easeOut' }}
            className="pointer-events-auto md:hidden mx-auto mt-2.5 max-w-6xl rounded-2xl bg-white/90 backdrop-blur-xl border border-slate-200/80 p-4 shadow-[0_20px_48px_rgba(15,23,42,0.14)]"
          >
            <nav className="flex flex-col gap-1" aria-label="Mobile">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link.href, true)}
                  className="flex items-center justify-between rounded-xl px-3.5 py-2.5 text-base font-medium text-slate-700 hover:bg-slate-900/5 hover:text-slate-950 transition-colors"
                >
                  <span>{link.label}</span>
                  {link.hasDropdown && <ChevronDown className="h-4 w-4 text-slate-400" />}
                </a>
              ))}
            </nav>

            <div className="mt-4 pt-4 border-t border-slate-200/80 flex flex-col gap-2">
              <a
                href="/#contact"
                onClick={(e) => handleNavClick(e, '/#contact', true)}
                className="w-full rounded-xl py-2.5 text-center text-sm font-semibold text-slate-700 hover:bg-slate-100 transition-colors"
              >
                Contact
              </a>
              <a
                href="/#contact"
                onClick={(e) => {
                  handleNavClick(e, '/#contact', true);
                  analyticsService.track('ConsultationClick', { source: 'mobile_navbar' });
                }}
                className="inline-flex w-full items-center justify-center gap-1.5 rounded-xl bg-[#1A2FFB] hover:bg-[#1425CC] py-3 text-sm font-semibold text-white shadow-sm transition-transform active:scale-[0.98]"
              >
                <span>Start a Project</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
