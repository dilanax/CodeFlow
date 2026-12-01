import { ServiceRequestModel, type IServiceRequestData } from '../models/ServiceRequest.js';
import type { IServiceRequestRepository, StoredServiceRequest } from './IServiceRequestRepository.js';

export class MongoServiceRequestRepository implements IServiceRequestRepository {
  async create(data: IServiceRequestData): Promise<StoredServiceRequest> {
    const doc = await ServiceRequestModel.create(data);
    return {
      id: String(doc._id),
      fullName: doc.fullName,
      whatsappNumber: doc.whatsappNumber,
      email: doc.email,
      requiredService: doc.requiredService,
      estimatedBudget: doc.estimatedBudget,
      projectRequirements: doc.projectRequirements,
      utmSource: doc.utmSource,
      utmMedium: doc.utmMedium,
      utmCampaign: doc.utmCampaign,
      createdAt: doc.createdAt ?? new Date(),
    };
  }

  async findAll(): Promise<StoredServiceRequest[]> {
    const docs = await ServiceRequestModel.find().sort({ createdAt: -1 }).lean();
    return docs.map((doc) => ({
      id: String(doc._id),
      fullName: doc.fullName,
      whatsappNumber: doc.whatsappNumber,
      email: doc.email,
      requiredService: doc.requiredService,
      estimatedBudget: doc.estimatedBudget,
      projectRequirements: doc.projectRequirements,
      utmSource: doc.utmSource,
      utmMedium: doc.utmMedium,
      utmCampaign: doc.utmCampaign,
      createdAt: doc.createdAt ?? new Date(),
    }));
  }
}
