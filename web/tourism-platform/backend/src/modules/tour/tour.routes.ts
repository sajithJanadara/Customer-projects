import { Router } from 'express';
import { requireAuth, requireRoles } from '../auth/auth.middleware.js';
import {
  createTourHandler, deleteTourHandler, getAdminTour, getPublicTour,
  listAdminTours, listPublicTours, updateTourHandler
} from './tour.controller.js';

export const tourRouter = Router();

tourRouter.get('/', listPublicTours);

tourRouter.get('/admin', requireAuth, requireRoles('ADMIN','EDITOR'), listAdminTours);
tourRouter.get('/admin/:id', requireAuth, requireRoles('ADMIN','EDITOR'), getAdminTour);
tourRouter.post('/admin', requireAuth, requireRoles('ADMIN','EDITOR'), createTourHandler);
tourRouter.put('/admin/:id', requireAuth, requireRoles('ADMIN','EDITOR'), updateTourHandler);
tourRouter.delete('/admin/:id', requireAuth, requireRoles('ADMIN'), deleteTourHandler);
tourRouter.get('/:slug', getPublicTour);
