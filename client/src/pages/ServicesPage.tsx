import { useEffect, useState } from 'react';
import Lenis from 'lenis';
import { Navigation } from '../components/layout/Navigation';
import { MobileContactBar } from '../components/layout/MobileContactBar';
import { Footer } from '../components/layout/Footer';
import { HeroSection } from '../components/sections/HeroSection';
import { IntroSection } from '../components/sections/IntroSection';
import { ServicesSection } from '../components/sections/ServicesSection';
import { SoftwareSolutionsSection } from '../components/sections/SoftwareSolutionsSection';
import { ProjectShowcase } from '../components/sections/ProjectShowcase';
import { ProcessTimeline } from '../components/sections/ProcessTimeline';
import { Testimonials } from '../components/sections/Testimonials';
import { ServiceRequestForm } from '../components/sections/ServiceRequestForm';
import { useUtmParams } from '../hooks/useUtmParams';
import { useReducedMotion } from '../hooks/useReducedMotion';
import type { ServiceSlug } from '../config/services.config';

export function ServicesPage() {
  const { serviceParam, utmSource, utmMedium, utmCampaign } = useUtmParams();
  const [selectedService, setSelectedService] = useState<ServiceSlug | null>(serviceParam);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (serviceParam) {
      setSelectedService(serviceParam);
    }
  }, [serviceParam]);

  useEffect(() => {
    if (reducedMotion) return;

    const lenis = new Lenis({
      duration: 1.1,
      smoothWheel: true,
    });

    let rafId = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
    };
  }, [reducedMotion]);

  return (
    <div className="min-h-screen flex flex-col bg-[var(--background)] text-[var(--text-primary)]">
      <Navigation />
      <main className="flex-1">
        <HeroSection />
        <IntroSection />
        <ServicesSection onSelectService={setSelectedService} />
        <SoftwareSolutionsSection />
        <ProjectShowcase />
        <ProcessTimeline />
        <Testimonials />
        <ServiceRequestForm
          preselectedService={selectedService}
          utmSource={utmSource}
          utmMedium={utmMedium}
          utmCampaign={utmCampaign}
        />
      </main>
      <Footer />
      <MobileContactBar />
    </div>
  );
}
