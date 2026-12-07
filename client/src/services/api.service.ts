export interface ServiceRequestPayload {
  fullName: string;
  whatsappNumber: string;
  email?: string;
  requiredService: string;
  estimatedBudget?: string;
  projectRequirements: string;
  honeypot?: string;
  utmSource?: string;
  utmMedium?: string;
  utmCampaign?: string;
}

export interface ServiceRequestResponse {
  success: boolean;
  message: string;
  data?: {
    id: string;
    createdAt: string;
  };
  errors?: Record<string, string[]>;
}

export interface ILeadApiClient {
  submitServiceRequest(payload: ServiceRequestPayload): Promise<ServiceRequestResponse>;
}

class FetchLeadApiClient implements ILeadApiClient {
  async submitServiceRequest(
    payload: ServiceRequestPayload
  ): Promise<ServiceRequestResponse> {
    const baseUrl = (import.meta.env.VITE_API_URL || '').replace(/\/$/, '');
    const response = await fetch(`${baseUrl}/api/service-requests`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });

    const data = (await response.json()) as ServiceRequestResponse;
    if (!response.ok) {
      throw new Error(data.message || 'Unable to submit request.');
    }
    return data;
  }
}

export const leadApiClient: ILeadApiClient = new FetchLeadApiClient();
