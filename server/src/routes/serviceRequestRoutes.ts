import { Router } from 'express';
import type { ServiceRequestController } from '../controllers/ServiceRequestController.js';
import { validateServiceRequest } from '../middleware/validator.js';
import { serviceRequestLimiter } from '../middleware/rateLimiter.js';

export function createServiceRequestRouter(controller: ServiceRequestController): Router {
  const router = Router();

  router.get('/health', controller.health);
  router.post(
    '/service-requests',
    serviceRequestLimiter,
    validateServiceRequest,
    controller.create
  );

  return router;
}
