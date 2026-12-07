export interface ProjectItem {
  id: string;
  title: string;
  category: string;
  year: string;
  summary: string;
  deliverables: string[];
  accentColor: string;
  image: string;
  publiclyVerified: boolean;
}

export const projectsConfig: ProjectItem[] = [
  {
    id: 'supermarket-pos',
    title: 'Retail & Supermarket POS',
    category: 'Custom Software',
    year: '2025',
    summary:
      'High-speed point-of-sale, barcode billing, real-time stock tracking, and multi-branch inventory management built for retail operations.',
    deliverables: ['POS Terminal UI', 'Inventory Engine', 'Sales Analytics'],
    accentColor: '#1A2FFB',
    image: '/projects/pos-retail.jpg',
    publiclyVerified: true,
  },
  {
    id: 'event-ticketing',
    title: 'Event Ticketing Platform',
    category: 'Web Application',
    year: '2025',
    summary:
      'End-to-end event discovery, QR-code ticket generation, seat selection, and instant payment verification for live events.',
    deliverables: ['Booking Flow', 'QR Validation', 'Organizer Dashboard'],
    accentColor: '#101014',
    image: '/projects/ticketing.jpg',
    publiclyVerified: true,
  },
  {
    id: 'agri-advisory-ai',
    title: 'AI Agricultural Advisory',
    category: 'AI & Automation',
    year: '2024',
    summary:
      'Intelligent crop diagnostics and localized advisory assistant helping growers make data-driven decisions.',
    deliverables: ['AI Assistant', 'Field Analytics', 'Mobile-First Web'],
    accentColor: '#1A2FFB',
    image: '/projects/agriculture-ai.jpg',
    publiclyVerified: true,
  },
  {
    id: 'commerce-storefront',
    title: 'Modern E-Commerce Storefront',
    category: 'E-Commerce',
    year: '2024',
    summary:
      'Conversion-focused online storefront with streamlined checkout, order tracking, and automated inventory sync.',
    deliverables: ['Storefront UX', 'Payment Gateway', 'Admin Portal'],
    accentColor: '#626675',
    image: '/projects/ecommerce.jpg',
    publiclyVerified: true,
  },
];
