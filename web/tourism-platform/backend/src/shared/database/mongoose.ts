import mongoose from 'mongoose';
import { env } from '../../app/config/env.js';
import { logger } from '../logging/logger.js';

export async function connectDatabase(): Promise<void> {
  await mongoose.connect(env.MONGODB_URI, {
    dbName: env.MONGODB_DB_NAME,
    serverSelectionTimeoutMS: 5000
  });
  logger.info({ database: env.MONGODB_DB_NAME }, 'MongoDB connected');
}

export async function disconnectDatabase(): Promise<void> {
  await mongoose.disconnect();
}
