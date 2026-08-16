import type { RequestHandler } from 'express';
import { AppError } from '../../shared/errors/AppError.js';
import { createTourSchema, tourQuerySchema } from './tour.schemas.js';
import * as service from './tour.service.js';

function customerId(req: Parameters<RequestHandler>[0]): string {
  if (!req.auth) throw new AppError('UNAUTHORIZED', 'Authentication is required.', 401);
  return req.auth.customerId;
}

export const listPublicTours: RequestHandler = async (req, res, next) => {
  try {
    const query = tourQuerySchema.parse(req.query);
    res.json(await service.listTours(process.env.CUSTOMER_ID ?? 'serendipity-sri-lanka', query, true));
  } catch (e) { next(e); }
};

export const getPublicTour: RequestHandler = async (req, res, next) => {
  try { res.json(await service.getTour(process.env.CUSTOMER_ID ?? 'serendipity-sri-lanka', req.params.slug)); }
  catch (e) { next(e); }
};

export const listAdminTours: RequestHandler = async (req, res, next) => {
  try { const q = tourQuerySchema.parse(req.query); res.json(await service.listTours(customerId(req), q, false)); }
  catch (e) { next(e); }
};

export const getAdminTour: RequestHandler = async (req, res, next) => {
  try { res.json(await service.adminGetTour(customerId(req), req.params.id)); }
  catch (e) { next(e); }
};

export const createTourHandler: RequestHandler = async (req, res, next) => {
  try { const input = createTourSchema.parse(req.body); res.status(201).json(await service.createTour(customerId(req), input)); }
  catch (e) { next(e); }
};

export const updateTourHandler: RequestHandler = async (req, res, next) => {
  try { const input = createTourSchema.parse(req.body); res.json(await service.updateTour(customerId(req), req.params.id, input)); }
  catch (e) { next(e); }
};

export const deleteTourHandler: RequestHandler = async (req, res, next) => {
  try { await service.deleteTour(customerId(req), req.params.id); res.status(204).send(); }
  catch (e) { next(e); }
};
