export interface TestimonialItem {
  id: string;
  quote: string;
  clientName: string;
  businessName: string;
  projectRef: string;
  avatarUrl?: string;
}

/**
 * Populate only with verified client feedback and explicit permission.
 * When empty, the Testimonials section remains hidden per studio guidelines.
 */
export const testimonialsConfig: TestimonialItem[] = [];
