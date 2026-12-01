import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import { env } from './config/env.js';
import { connectDatabase } from './config/db.js';
import { MongoServiceRequestRepository } from './repositories/MongoServiceRequestRepository.js';
import { InMemoryServiceRequestRepository } from './repositories/InMemoryServiceRequestRepository.js';
import { ServiceRequestService } from './services/ServiceRequestService.js';
import { ServiceRequestController } from './controllers/ServiceRequestController.js';
import { createServiceRequestRouter } from './routes/serviceRequestRoutes.js';
import { errorHandler } from './middleware/errorHandler.js';

async function bootstrap(): Promise<void> {
  const app = express();

  app.use(helmet());
  app.use(
    cors({
      origin: env.CLIENT_ORIGIN,
      methods: ['GET', 'POST'],
    })
  );
  app.use(express.json({ limit: '32kb' }));

  const isMongoConnected = await connectDatabase();
  const repository = isMongoConnected
    ? new MongoServiceRequestRepository()
    : new InMemoryServiceRequestRepository();

  const service = new ServiceRequestService(repository);
  const controller = new ServiceRequestController(service);

  app.use('/api', createServiceRequestRouter(controller));
  app.use(errorHandler);

  app.listen(env.PORT, () => {
    console.log(`[Server] Running at http://localhost:${env.PORT}`);
  });
}

bootstrap();
