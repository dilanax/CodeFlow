import type { IServiceRequestData } from '../models/ServiceRequest.js';
import type { IServiceRequestRepository, StoredServiceRequest } from '../repositories/IServiceRequestRepository.js';

export class ServiceRequestService {
  constructor(private readonly repository: IServiceRequestRepository) {}

  async submitRequest(payload: IServiceRequestData): Promise<StoredServiceRequest> {
    return this.repository.create(payload);
  }

  async listRequests(): Promise<StoredServiceRequest[]> {
    return this.repository.findAll();
  }
}
