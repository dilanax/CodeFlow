import type { IServiceRequestData } from '../models/ServiceRequest.js';

export interface StoredServiceRequest extends IServiceRequestData {
  id: string;
  createdAt: Date;
}

/**
 * Dependency Inversion interface for persisting service requests.
 */
export interface IServiceRequestRepository {
  create(data: IServiceRequestData): Promise<StoredServiceRequest>;
  findAll(): Promise<StoredServiceRequest[]>;
}
