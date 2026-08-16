import type { RequestHandler } from 'express';
import type { ZodType } from 'zod';
import { AppError } from '../errors/AppError.js';

export const validateBody = <T>(schema: ZodType<T>): RequestHandler => (req, _res, next) => {
  const result = schema.safeParse(req.body);
  if (!result.success) {
    next(new AppError('VALIDATION_ERROR', 'Request validation failed.', 400, result.error.flatten()));
    return;
  }
  req.body = result.data;
  next();
};

export const validateQuery = <T>(schema: ZodType<T>): RequestHandler => (req, _res, next) => {
  const result = schema.safeParse(req.query);
  if (!result.success) {
    next(new AppError('VALIDATION_ERROR', 'Query validation failed.', 400, result.error.flatten()));
    return;
  }
  req.query = result.data as typeof req.query;
  next();
};
