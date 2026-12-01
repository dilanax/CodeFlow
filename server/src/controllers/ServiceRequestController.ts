import type { Request, Response, NextFunction } from 'express';
import type { ServiceRequestService } from '../services/ServiceRequestService.js';
import type { IServiceRequestData } from '../models/ServiceRequest.js';

export class ServiceRequestController {
  constructor(private readonly service: ServiceRequestService) {}

  create = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const payload = req.body as IServiceRequestData;
      const created = await this.service.submitRequest(payload);
      res.status(201).json({
        success: true,
        message: 'Project request received successfully.',
        data: {
          id: created.id,
          createdAt: created.createdAt,
        },
      });
    } catch (error) {
      next(error);
    }
  };

  health = (_req: Request, res: Response): void => {
    res.status(200).json({ status: 'ok', timestamp: new Date().toISOString() });
  };
}
