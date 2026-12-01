import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import type { ServiceItem } from '../../config/services.config';
import { Mini3DObject } from '../3d/Mini3DObject';

interface ServiceCardProps {
  service: ServiceItem;
  onSelect: (service: ServiceItem) => void;
  featured?: boolean;
}

export function ServiceCard({ service, onSelect, featured = false }: ServiceCardProps) {
  const [hovered, setHovered] = useState(false);

  const colorMap = {
    blue: '#1A2FFB',
    ceramic: '#FFFFFF',
    silver: '#D5D8E2',
    dark: '#101014',
  };

  return (
    <article
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className={`group relative rounded-[var(--radius-large)] border border-[var(--border)] bg-white p-7 sm:p-8 flex flex-col justify-between transition-all duration-300 hover:-translate-y-1 hover:border-[var(--primary)]/50 ${
        featured ? 'md:col-span-2' : ''
      }`}
    >
      <div className="flex items-start justify-between gap-4">
        <span className="font-mono-tech text-xs uppercase tracking-widest text-[var(--text-secondary)]">
          {service.number}
        </span>
        <Mini3DObject
          shape={service.shape}
          color={colorMap[service.accent]}
          hovered={hovered}
          className="w-16 h-16 sm:w-20 sm:h-20"
        />
      </div>

      <div className="mt-6">
        <h3 className="font-display text-2xl sm:text-3xl font-bold text-[var(--text-primary)]">
          {service.title}
        </h3>
        <p className="mt-3 text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed">
          {service.description}
        </p>
      </div>

      <div className="mt-8 pt-5 border-t border-[var(--border)]/70 flex items-center justify-between">
        <button
          type="button"
          onClick={() => onSelect(service)}
          className="inline-flex items-center gap-2 text-sm font-semibold text-[var(--primary)] group-hover:text-[var(--primary-hover)] transition-colors"
        >
          <span>{service.ctaLabel}</span>
          <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </button>
      </div>
    </article>
  );
}
