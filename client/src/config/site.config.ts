export const siteConfig = {
  brandName: 'KodeFlow',
  domain: 'https://kodeflow-three.vercel.app',
  whatsappNumber: '94705390664',
  whatsappDefaultMessage:
    'Hi KodeFlow, I visited your website and would like to discuss a project.',
  bookingUrl: '#contact', // Configurable placeholder: replace with Calendly/Cal.com URL if desired
  email: 'info.kodeflowd@gmail.com',
  socials: {
    linkedin: 'https://www.linkedin.com/in/dilan-avishka/',
    github: 'https://github.com/dilanax',
    facebook: 'https://www.facebook.com/kodeflow.lk/',
    instagram: 'https://www.instagram.com/kodeflowd/',
    youtube: 'https://www.youtube.com/@KodeFlowSoftwareSolutions',
  },
  navLinks: [
    { label: 'Home', href: '#hero' },
    { label: 'Services', href: '#services' },
    { label: 'Selected Work', href: '#work' },
    { label: 'Process', href: '#process' },
    { label: 'Contact', href: '#contact' },
  ],
} as const;

export function buildWhatsAppUrl(customMessage?: string): string {
  const text = encodeURIComponent(customMessage || siteConfig.whatsappDefaultMessage);
  return `https://wa.me/${siteConfig.whatsappNumber}?text=${text}`;
}
