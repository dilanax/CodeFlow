import { z } from 'zod';
import type { Request, Response, NextFunction } from 'express';

export const serviceRequestSchema = z.object({
  fullName: z.string().trim().min(2, 'Full name must be at least 2 characters').max(120),
  whatsappNumber: z
    .string()
    .trim()
    .min(7, 'Please enter a valid WhatsApp number')
    .max(30)
    .regex(/^[+\d\s()-]+$/, 'WhatsApp number contains invalid characters'),
  email: z
    .string()
    .trim()
    .email('Please enter a valid email address')
    .max(160)
    .optional()
    .or(z.literal('')),
  requiredService: z.string().trim().min(2, 'Please select a service').max(80),
  estimatedBudget: z.string().trim().max(60).optional().or(z.literal('')),
  projectRequirements: z
    .string()
    .trim()
    .min(10, 'Please describe your project requirements (at least 10 characters)')
    .max(2000),
  honeypot: z.string().max(0, 'Spam detected').optional(),
  utmSource: z.string().trim().max(100).optional(),
  utmMedium: z.string().trim().max(100).optional(),
  utmCampaign: z.string().trim().max(150).optional(),
});

export function validateServiceRequest(req: Request, res: Response, next: NextFunction): void {
  const parsed = serviceRequestSchema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({
      success: false,
      message: 'Validation failed',
      errors: parsed.error.flatten().fieldErrors,
    });
    return;
  }

  const { honeypot, ...cleanData } = parsed.data;
  if (honeypot && honeypot.length > 0) {
    res.status(400).json({ success: false, message: 'Invalid submission' });
    return;
  }

  req.body = cleanData;
  next();
}
