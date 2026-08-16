import { Router } from 'express';
import { requireAuth, requireRoles } from '../auth/auth.middleware.js';
import * as c from './destination.controller.js';

export const destinationRouter=Router();
destinationRouter.get('/admin',requireAuth,requireRoles('ADMIN','EDITOR'),c.listAdmin);
destinationRouter.get('/admin/:id',requireAuth,requireRoles('ADMIN','EDITOR'),c.getAdmin);
destinationRouter.post('/admin',requireAuth,requireRoles('ADMIN','EDITOR'),c.create);
destinationRouter.put('/admin/:id',requireAuth,requireRoles('ADMIN','EDITOR'),c.update);
destinationRouter.delete('/admin/:id',requireAuth,requireRoles('ADMIN'),c.remove);
destinationRouter.get('/',c.listPublic);
destinationRouter.get('/:slug',c.getPublic);
