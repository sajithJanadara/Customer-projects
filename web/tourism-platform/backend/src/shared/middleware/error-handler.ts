import type { ErrorRequestHandler } from 'express';
import mongoose from 'mongoose';
import { AppError } from '../errors/AppError.js';
import { logger } from '../logging/logger.js';

export const errorHandler: ErrorRequestHandler = (error, req, res, _next) => {
  let appError: AppError;

  if (error instanceof AppError) {
    appError = error;
  } else if (error instanceof mongoose.Error.ValidationError) {
    appError = new AppError('VALIDATION_ERROR', 'Request validation failed.', 400, error.errors);
  } else if (error instanceof mongoose.Error.CastError) {
    appError = new AppError('INVALID_ID', 'Invalid resource id.', 400);
  } else if ((error as { code?: number })?.code === 11000) {
    appError = new AppError('DUPLICATE_RESOURCE', 'A resource with the same unique value already exists.', 409);
  } else {
    logger.error({ err: error, path: req.path, method: req.method }, 'Unhandled request error');
    appError = new AppError('INTERNAL_ERROR', 'An unexpected error occurred.', 500);
  }

  res.status(appError.statusCode).json({
    code: appError.code,
    message: appError.message,
    ...(appError.details ? { details: appError.details } : {}),
    timestamp: new Date().toISOString(),
    traceId: req.id
  });
};
