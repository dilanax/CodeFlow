export const siteConfig = {
  brandName: 'savin.',
  domain: 'https://savinudana.me',
  whatsappNumber: '94770000000', // Configurable placeholder: replace with verified WhatsApp number
  whatsappDefaultMessage:
    'Hi Savin, I visited your services page and would like to discuss a project.',
  bookingUrl: '#contact', // Configurable placeholder: replace with Calendly/Cal.com URL if desired
  email: 'hello@savinudana.me',
  socials: {
    linkedin: 'https://linkedin.com/in/savinudana',
    github: 'https://github.com/savinudana',
    instagram: 'https://instagram.com/savinudana',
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
