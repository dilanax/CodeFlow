import nodemailer from 'nodemailer';
import type { IServiceRequestData } from '../models/ServiceRequest.js';
import type { IServiceRequestRepository, StoredServiceRequest } from '../repositories/IServiceRequestRepository.js';

function createTransporter() {
  const user = process.env.EMAIL_USER;
  const pass = process.env.EMAIL_PASS;
  if (!user || !pass) return null;

  return nodemailer.createTransport({
    service: 'gmail',
    auth: { user, pass },
  });
}

export class ServiceRequestService {
  constructor(private readonly repository: IServiceRequestRepository) {}

  async submitRequest(payload: IServiceRequestData): Promise<StoredServiceRequest> {
    const saved = await this.repository.create(payload);

    const transporter = createTransporter();
    const to = process.env.EMAIL_TO || process.env.EMAIL_USER;
    if (transporter && to) {
      try {
        await transporter.sendMail({
          from: `"KodeFlow Website" <${process.env.EMAIL_USER}>`,
          to,
          replyTo: payload.email || undefined,
          subject: `New Project Request: ${payload.requiredService} — ${payload.fullName}`,
          text: [
            `Name: ${payload.fullName}`,
            `WhatsApp: ${payload.whatsappNumber}`,
            `Email: ${payload.email || 'N/A'}`,
            `Service: ${payload.requiredService}`,
            `Budget: ${payload.estimatedBudget || 'N/A'}`,
            `Requirements:\n${payload.projectRequirements}`,
          ].join('\n'),
        });
      } catch (err) {
        console.error('[Email] Failed to send notification:', err);
      }
    }

    return saved;
  }

  async listRequests(): Promise<StoredServiceRequest[]> {
    return this.repository.findAll();
  }
}
