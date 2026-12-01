import { useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { servicesConfig, type ServiceSlug } from '../config/services.config';

export interface UtmData {
  serviceParam: ServiceSlug | null;
  utmSource?: string;
  utmMedium?: string;
  utmCampaign?: string;
}

export function useUtmParams(): UtmData {
  const [searchParams] = useSearchParams();

  return useMemo(() => {
    const rawService = searchParams.get('service');
    const matched = servicesConfig.find((s) => s.slug === rawService);

    return {
      serviceParam: matched ? matched.slug : null,
      utmSource: searchParams.get('utm_source') || undefined,
      utmMedium: searchParams.get('utm_medium') || undefined,
      utmCampaign: searchParams.get('utm_campaign') || undefined,
    };
  }, [searchParams]);
}
