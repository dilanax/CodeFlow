import { Calendar, MessageCircle } from 'lucide-react';
import { buildWhatsAppUrl } from '../../config/site.config';
import { analyticsService } from '../../services/analytics.service';

export function MobileContactBar() {
  return (
    <div
      className="md:hidden fixed bottom-0 inset-x-0 z-30 bg-white/95 backdrop-blur-md border-t border-[var(--border)] px-4 pt-2.5 pb-[max(0.65rem,env(safe-area-inset-bottom))]"
      role="region"
      aria-label="Quick contact actions"
    >
      <div className="grid grid-cols-2 gap-2.5 max-w-md mx-auto">
        <a
          href={buildWhatsAppUrl()}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() =>
            analyticsService.track('WhatsAppClick', { source: 'mobile_sticky_bar' })
          }
          className="inline-flex items-center justify-center gap-2 rounded-full bg-[var(--whatsapp)] text-[#071B0E] py-3 px-4 text-sm font-semibold"
        >
          <MessageCircle className="w-4 h-4 shrink-0" />
          <span>WhatsApp</span>
        </a>
        <a
          href="#contact"
          onClick={() =>
            analyticsService.track('ConsultationClick', { source: 'mobile_sticky_bar' })
          }
          className="inline-flex items-center justify-center gap-2 rounded-full bg-[var(--primary)] text-white py-3 px-4 text-sm font-semibold"
        >
          <Calendar className="w-4 h-4 shrink-0" />
          <span>Book Consultation</span>
        </a>
      </div>
    </div>
  );
}
