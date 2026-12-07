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
      className={`group relative rounded-[var(--radius-large)] border border-[var(--border)] bg-white overflow-hidden flex flex-col justify-between transition-all duration-300 hover:-translate-y-1 hover:border-[var(--primary)]/50 ${
        featured ? 'md:col-span-2' : ''
      }`}
    >
      {service.image && (
        <div className="aspect-[4/3] w-full bg-slate-50 border-b border-[var(--border)]/70 overflow-hidden">
          <img
            src={service.image}
            alt={service.title}
            className="h-full w-full object-contain transition-transform duration-500 group-hover:scale-105"
          />
        </div>
      )}

      <div className="p-6 flex-1 flex flex-col justify-between">
        {!service.image && (
          <div className="flex justify-end mb-2">
            <Mini3DObject
              shape={service.shape}
              color={colorMap[service.accent]}
              hovered={hovered}
              className="w-16 h-16 sm:w-20 sm:h-20"
            />
          </div>
        )}

        <div>
          <h3 className="font-display text-xl sm:text-2xl font-bold text-[var(--text-primary)]">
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
      </div>
    </article>
  );
}
