import mongoose, { Schema, type Document } from 'mongoose';

export interface IServiceRequestData {
  fullName: string;
  whatsappNumber: string;
  email?: string;
  requiredService: string;
  estimatedBudget?: string;
  projectRequirements: string;
  utmSource?: string;
  utmMedium?: string;
  utmCampaign?: string;
  createdAt?: Date;
}

export interface IServiceRequestDocument extends IServiceRequestData, Document {}

const serviceRequestSchema = new Schema<IServiceRequestDocument>(
  {
    fullName: { type: String, required: true, trim: true, maxlength: 120 },
    whatsappNumber: { type: String, required: true, trim: true, maxlength: 30 },
    email: { type: String, trim: true, lowercase: true, maxlength: 160 },
    requiredService: { type: String, required: true, trim: true, maxlength: 80 },
    estimatedBudget: { type: String, trim: true, maxlength: 60 },
    projectRequirements: { type: String, required: true, trim: true, maxlength: 2000 },
    utmSource: { type: String, trim: true, maxlength: 100 },
    utmMedium: { type: String, trim: true, maxlength: 100 },
    utmCampaign: { type: String, trim: true, maxlength: 150 },
  },
  { timestamps: true }
);

export const ServiceRequestModel = mongoose.model<IServiceRequestDocument>(
  'ServiceRequest',
  serviceRequestSchema
);
