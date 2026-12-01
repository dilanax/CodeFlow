import mongoose from 'mongoose';
import { env } from './env.js';

/**
 * Connects to MongoDB when MONGODB_URI is configured.
 * Returns true if connected, false if running in-memory fallback mode.
 */
export async function connectDatabase(): Promise<boolean> {
  if (!env.MONGODB_URI) {
    console.warn('[DB] MONGODB_URI not set — running with InMemoryServiceRequestRepository');
    return false;
  }

  try {
    await mongoose.connect(env.MONGODB_URI);
    console.log('[DB] Connected to MongoDB');
    return true;
  } catch (error) {
    console.error('[DB] MongoDB connection failed, falling back to in-memory store:', error);
    return false;
  }
}
