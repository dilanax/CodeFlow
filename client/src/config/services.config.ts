export type ServiceSlug =
  | 'website-development'
  | 'ecommerce'
  | 'custom-software'
  | 'mobile-app'
  | 'ai-automation'
  | 'ui-ux-design';

export interface ServiceItem {
  id: string;
  number: string;
  slug: ServiceSlug;
  title: string;
  description: string;
  ctaLabel: string;
  shape: 'torus' | 'cube' | 'octahedron' | 'capsule' | 'icosahedron' | 'knot';
  accent: 'blue' | 'ceramic' | 'silver' | 'dark';
  image?: string;
}

export const servicesConfig: ServiceItem[] = [
  {
    id: 'website-development',
    number: '01',
    slug: 'website-development',
    title: 'Website Development',
    description:
      'Modern business websites, landing pages, portfolio websites and custom web applications.',
    ctaLabel: 'Request Website',
    shape: 'torus',
    accent: 'blue',
    image: '/services/web-dev.jpg',
  },
  {
    id: 'ecommerce',
    number: '02',
    slug: 'ecommerce',
    title: 'E-Commerce Solutions',
    description:
      'Online stores, product management systems, payment integrations and customer-focused shopping experiences.',
    ctaLabel: 'Launch Store',
    shape: 'cube',
    accent: 'ceramic',
    image: '/services/ecommerce.jpg',
  },
  {
    id: 'custom-software',
    number: '03',
    slug: 'custom-software',
    title: 'Custom Software Development',
    description:
      'POS systems, inventory management systems, booking platforms and business management applications.',
    ctaLabel: 'Build Software',
    shape: 'octahedron',
    accent: 'dark',
    image: '/services/custom-software.jpg',
  },
  {
    id: 'mobile-app',
    number: '04',
    slug: 'mobile-app',
    title: 'Mobile App Development',
    description:
      'Responsive and user-friendly mobile applications for Android and iOS.',
    ctaLabel: 'Create Mobile App',
    shape: 'capsule',
    accent: 'silver',
    image: '/services/mobile-app.jpg',
  },
  {
    id: 'ai-automation',
    number: '05',
    slug: 'ai-automation',
    title: 'AI & Automation',
    description:
      'AI-powered assistants, intelligent analytics, machine learning solutions and workflow automation.',
    ctaLabel: 'Automate with AI',
    shape: 'icosahedron',
    accent: 'blue',
    image: '/services/ai-automation.jpg',
  },
  {
    id: 'ui-ux-design',
    number: '06',
    slug: 'ui-ux-design',
    title: 'UI/UX Design',
    description:
      'Premium digital product design, interactive interfaces, prototypes and user experience improvements.',
    ctaLabel: 'Design Product',
    shape: 'knot',
    accent: 'ceramic',
    image: '/services/ui-ux.jpg',
  },
];
