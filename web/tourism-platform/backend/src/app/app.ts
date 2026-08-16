import path from 'node:path';
import fs from 'node:fs';
import express from 'express';
import helmet from 'helmet';
import cors from 'cors';
import cookieParser from 'cookie-parser';
import rateLimit from 'express-rate-limit';
import pinoHttp from 'pino-http';
import { env } from './config/env.js';
import { logger } from '../shared/logging/logger.js';
import { notFound } from '../shared/middleware/not-found.js';
import { errorHandler } from '../shared/middleware/error-handler.js';

import { authRouter } from '../modules/auth/auth.routes.js';
import { tourRouter } from '../modules/tour/tour.routes.js';
import { destinationRouter } from '../modules/destination/destination.routes.js';
import { blogRouter } from '../modules/blog/blog.routes.js';
import { enquiryRouter } from '../modules/enquiry/enquiry.routes.js';
import { mediaRouter } from '../modules/media/media.routes.js';
import { dashboardRouter } from '../modules/dashboard/dashboard.routes.js';

export function createApp() {
  const app = express();

  if (env.TRUST_PROXY) app.set('trust proxy', 1);

  app.use(pinoHttp({ logger }));

  app.use(helmet({
    crossOriginResourcePolicy: { policy: 'cross-origin' }
  }));

  const origins = env.CORS_ALLOWED_ORIGINS.split(',').map(v => v.trim()).filter(Boolean);

  app.use(cors({
    origin: origins.length ? origins : false,
    credentials: true
  }));

  app.use(rateLimit({
    windowMs: 60_000,
    limit: 120,
    standardHeaders: 'draft-8',
    legacyHeaders: false
  }));

  app.use(express.json({ limit: '1mb' }));
  app.use(express.urlencoded({ extended: true, limit: '1mb' }));
  app.use(cookieParser());

  const uploadDir = path.resolve(env.UPLOAD_DIR);
  fs.mkdirSync(uploadDir, { recursive: true });

  app.use('/uploads', express.static(uploadDir, {
    immutable: true,
    maxAge: '7d'
  }));

  app.get('/api/v1/health', (_req, res) => {
    res.status(200).json({
      status: 'ok',
      timestamp: new Date().toISOString()
    });
  });

  app.use('/api/v1/auth', authRouter);
  app.use('/api/v1/tours', tourRouter);
  app.use('/api/v1/destinations', destinationRouter);
  app.use('/api/v1/blog', blogRouter);
  app.use('/api/v1/enquiries', enquiryRouter);
  app.use('/api/v1/media', mediaRouter);
  app.use('/api/v1/admin', dashboardRouter);

  const browserDir = path.resolve('public/browser');

  if (fs.existsSync(browserDir)) {
    app.use(express.static(browserDir, {
      index: false,
      maxAge: env.NODE_ENV === 'production' ? '1y' : 0,
      immutable: env.NODE_ENV === 'production'
    }));

    app.get(/^(?!\/api\/|\/uploads\/).*/, (_req, res) => {
      res.sendFile(path.join(browserDir, 'index.html'));
    });
  }

  app.use(notFound);
  app.use(errorHandler);

  return app;
}
