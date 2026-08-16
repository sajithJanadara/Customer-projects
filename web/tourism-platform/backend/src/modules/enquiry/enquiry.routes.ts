import {Router} from 'express';
import {requireAuth,requireRoles} from '../auth/auth.middleware.js';
import * as c from './enquiry.controller.js';
export const enquiryRouter=Router();
enquiryRouter.post('/',c.create);
enquiryRouter.get('/admin',requireAuth,requireRoles('ADMIN','EDITOR'),c.listAdmin);
enquiryRouter.patch('/admin/:id/status',requireAuth,requireRoles('ADMIN','EDITOR'),c.updateStatus);
