import { randomUUID } from 'node:crypto';
import type { IServiceRequestData } from '../models/ServiceRequest.js';
import type { IServiceRequestRepository, StoredServiceRequest } from './IServiceRequestRepository.js';

export class InMemoryServiceRequestRepository implements IServiceRequestRepository {
  private readonly items: StoredServiceRequest[] = [];

  async create(data: IServiceRequestData): Promise<StoredServiceRequest> {
    const record: StoredServiceRequest = {
      ...data,
      id: randomUUID(),
      createdAt: new Date(),
    };
    this.items.unshift(record);
    return record;
  }

  async findAll(): Promise<StoredServiceRequest[]> {
    return [...this.items];
  }
}
