import { MessageCircle } from 'lucide-react';
import { buildWhatsAppUrl } from '../../config/site.config';
import { analyticsService } from '../../services/analytics.service';
import { MagneticButton } from './MagneticButton';

interface WhatsAppButtonProps {
  label?: string;
  customMessage?: string;
  source?: string;
  variant?: 'solid' | 'outline';
  className?: string;
}

export function WhatsAppButton({
  label = 'Chat on WhatsApp',
  customMessage,
  source = 'general',
  variant = 'outline',
  className = '',
}: WhatsAppButtonProps) {
  const baseStyles =
    variant === 'solid'
      ? 'bg-[var(--whatsapp)] text-[#071B0E] hover:brightness-95'
      : 'border border-[var(--border)] bg-white/80 text-[var(--text-primary)] hover:border-[var(--whatsapp)] hover:bg-[var(--whatsapp)]/10';

  return (
    <MagneticButton
      href={buildWhatsAppUrl(customMessage)}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() => analyticsService.track('WhatsAppClick', { source })}
      className={`animate-float-btn inline-flex items-center justify-center gap-2.5 rounded-full px-6 py-3.5 text-sm font-semibold transition-all duration-200 ${baseStyles} ${className}`}
    >
      <MessageCircle className="w-4 h-4 shrink-0" />
      <span>{label}</span>
    </MagneticButton>
  );
}
