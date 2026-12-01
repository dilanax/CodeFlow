export type AnalyticsEventName =
  | 'WhatsAppClick'
  | 'ServiceSelected'
  | 'ConsultationClick'
  | 'FormStart'
  | 'SuccessfulLeadSubmission';

declare global {
  interface Window {
    fbq?: (...args: unknown[]) => void;
    gtag?: (...args: unknown[]) => void;
  }
}

export const analyticsService = {
  track(event: AnalyticsEventName, params?: Record<string, string>): void {
    if (typeof window === 'undefined') return;

    if (typeof window.fbq === 'function') {
      const fbEvent = event === 'SuccessfulLeadSubmission' ? 'Lead' : 'trackCustom';
      if (fbEvent === 'Lead') {
        window.fbq('track', 'Lead', params);
      } else {
        window.fbq('trackCustom', event, params);
      }
    }

    if (typeof window.gtag === 'function') {
      window.gtag('event', event, params);
    }
  },
};
