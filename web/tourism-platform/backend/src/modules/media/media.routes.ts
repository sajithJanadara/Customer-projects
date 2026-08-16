import {Router} from 'express';
import {requireAuth,requireRoles} from '../auth/auth.middleware.js';
import {uploadImage,uploadMiddleware} from './media.controller.js';
export const mediaRouter=Router();
mediaRouter.post('/upload',requireAuth,requireRoles('ADMIN','EDITOR'),uploadMiddleware,uploadImage);
