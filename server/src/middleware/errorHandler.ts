import type { Request, Response, NextFunction } from 'express';

export function errorHandler(
  err: Error,
  _req: Request,
  res: Response,
  _next: NextFunction
): void {
  console.error('[Server Error]', err);
  res.status(500).json({
    success: false,
    message: 'An unexpected error occurred. Please try again or reach out via WhatsApp.',
  });
}
