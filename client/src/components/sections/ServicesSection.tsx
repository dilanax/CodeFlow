import { servicesConfig, type ServiceItem, type ServiceSlug } from '../../config/services.config';
import { AnimatedHeading } from '../ui/AnimatedHeading';
import { ServiceCard } from './ServiceCard';
import { analyticsService } from '../../services/analytics.service';

interface ServicesSectionProps {
  onSelectService: (slug: ServiceSlug) => void;
}

export function ServicesSection({ onSelectService }: ServicesSectionProps) {
  const handleSelect = (service: ServiceItem) => {
    analyticsService.track('ServiceSelected', { service: service.slug });
    onSelectService(service.slug);
    const contactEl = document.getElementById('contact');
    contactEl?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="services" className="py-20 md:py-28">
      <div className="container-studio">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <div>
            <span className="font-mono-tech text-xs uppercase tracking-widest text-[var(--primary)]">
              [ 01 — CAPABILITIES ]
            </span>
            <AnimatedHeading
              as="h2"
              lines={['Digital Solutions.', 'Without Limits.']}
              className="section-headline font-bold mt-3 text-[var(--text-primary)]"
            />
          </div>
          <p className="max-w-md text-sm sm:text-base text-[var(--text-secondary)]">
            Tailored engineering and design services built to convert traffic into
            measurable business growth.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          {servicesConfig.map((service, index) => (
            <ServiceCard
              key={service.id}
              service={service}
              onSelect={handleSelect}
              featured={index === 0 || index === 4}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
