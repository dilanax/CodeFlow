import nodemailer from 'nodemailer';
import type { IServiceRequestData } from '../models/ServiceRequest.js';
import type { IServiceRequestRepository, StoredServiceRequest } from '../repositories/IServiceRequestRepository.js';

async function sendViaResend(payload: IServiceRequestData, apiKey: string, to: string) {
  const res = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${apiKey}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      from: 'KodeFlow Website <onboarding@resend.dev>',
      to: [to],
      reply_to: payload.email || undefined,
      subject: `New Project Request: ${payload.requiredService} — ${payload.fullName}`,
      text: [
        `Name: ${payload.fullName}`,
        `WhatsApp: ${payload.whatsappNumber}`,
        `Email: ${payload.email || 'N/A'}`,
        `Service: ${payload.requiredService}`,
        `Budget: ${payload.estimatedBudget || 'N/A'}`,
        `Requirements:\n${payload.projectRequirements}`,
      ].join('\n'),
    }),
  });

  if (!res.ok) {
    const body = await res.text();
    console.error('[Email/Resend] Failed:', res.status, body);
  }
}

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

    const resendKey = process.env.RESEND_API_KEY;
    const to = process.env.EMAIL_TO || process.env.EMAIL_USER || 'dilanavishka183@gmail.com';

    if (resendKey) {
      sendViaResend(payload, resendKey, to).catch((err) => {
        console.error('[Email/Resend] Error:', err);
      });
    } else {
      const transporter = createTransporter();
      if (transporter && to) {
        transporter
          .sendMail({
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
          })
          .catch((err) => {
            console.error('[Email] Failed to send notification:', err);
          });
      }
    }

    return saved;
  }

  async listRequests(): Promise<StoredServiceRequest[]> {
    return this.repository.findAll();
  }
}
