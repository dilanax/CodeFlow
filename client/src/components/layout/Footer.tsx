import { ArrowUp, Mail, MessageCircle } from 'lucide-react';
import { siteConfig, buildWhatsAppUrl } from '../../config/site.config';
import { Mini3DObject } from '../3d/Mini3DObject';
import { analyticsService } from '../../services/analytics.service';

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[var(--surface-dark)] text-white pt-20 pb-28 md:pb-14 border-t border-white/10">
      <div className="container-studio">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center pb-16 border-b border-white/10">
          <div className="lg:col-span-8">
            <span className="font-mono-tech text-xs uppercase tracking-widest text-[var(--accent-lime)]">
              [ READY WHEN YOU ARE ]
            </span>
            <h2 className="section-headline font-bold mt-4">
              Let&apos;s Build
              <br />
              What&apos;s Next.
            </h2>
          </div>
          <div className="lg:col-span-4 flex lg:justify-end">
            <Mini3DObject shape="torusKnot" color="#1A2FFB" className="w-32 h-32 md:w-40 md:h-40" />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 py-12 text-sm">
          <div>
            <p className="font-mono-tech text-xs uppercase tracking-wider text-white/50 mb-3">
              Direct Contact
            </p>
            <div className="flex flex-col gap-2.5">
              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => analyticsService.track('WhatsAppClick', { source: 'footer' })}
                className="inline-flex items-center gap-2 text-white hover:text-[var(--whatsapp)] transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                <span>WhatsApp Studio</span>
              </a>
              <a
                href={`mailto:${siteConfig.email}`}
                className="inline-flex items-center gap-2 text-white/80 hover:text-white transition-colors"
              >
                <Mail className="w-4 h-4" />
                <span>{siteConfig.email}</span>
              </a>
            </div>
          </div>

          <div>
            <p className="font-mono-tech text-xs uppercase tracking-wider text-white/50 mb-3">
              Socials
            </p>
            <div className="flex flex-col gap-2">
              <a
                href={siteConfig.socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="text-white/80 hover:text-white transition-colors"
              >
                LinkedIn
              </a>
              <a
                href={siteConfig.socials.github}
                target="_blank"
                rel="noopener noreferrer"
                className="text-white/80 hover:text-white transition-colors"
              >
                GitHub
              </a>
              <a
                href={siteConfig.socials.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="text-white/80 hover:text-white transition-colors"
              >
                Instagram
              </a>
            </div>
          </div>

          <div>
            <p className="font-mono-tech text-xs uppercase tracking-wider text-white/50 mb-3">
              Navigation
            </p>
            <div className="flex flex-col gap-2">
              {siteConfig.navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="text-white/80 hover:text-white transition-colors"
                >
                  {link.label}
                </a>
              ))}
            </div>
          </div>

          <div className="flex sm:justify-end items-start">
            <button
              type="button"
              onClick={scrollToTop}
              className="inline-flex items-center gap-2 rounded-full border border-white/20 px-5 py-2.5 text-xs font-mono-tech uppercase tracking-wider hover:bg-white hover:text-black transition-colors"
            >
              <span>Back to Top</span>
              <ArrowUp className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        <div className="pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/50 font-mono-tech">
          <span>© {new Date().getFullYear()} {siteConfig.brandName} All rights reserved.</span>
          <span>savinudana.me/services</span>
        </div>
      </div>
    </footer>
  );
}
