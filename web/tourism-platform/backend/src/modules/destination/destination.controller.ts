import type { RequestHandler } from 'express';
import { AppError } from '../../shared/errors/AppError.js';
import { destinationQuery, destinationSchema } from './destination.schemas.js';
import * as service from './destination.service.js';

function cid(req: Parameters<RequestHandler>[0]) { if(!req.auth) throw new AppError('UNAUTHORIZED','Authentication is required.',401); return req.auth.customerId; }

export const listPublic:RequestHandler=async(req,res,next)=>{try{res.json(await service.list(process.env.CUSTOMER_ID??'serendipity-sri-lanka',destinationQuery.parse(req.query),true));}catch(e){next(e);}};
export const getPublic:RequestHandler=async(req,res,next)=>{try{res.json(await service.getPublic(process.env.CUSTOMER_ID??'serendipity-sri-lanka',req.params.slug));}catch(e){next(e);}};
export const listAdmin:RequestHandler=async(req,res,next)=>{try{res.json(await service.list(cid(req),destinationQuery.parse(req.query),false));}catch(e){next(e);}};
export const getAdmin:RequestHandler=async(req,res,next)=>{try{res.json(await service.getAdmin(cid(req),req.params.id));}catch(e){next(e);}};
export const create:RequestHandler=async(req,res,next)=>{try{res.status(201).json(await service.create(cid(req),destinationSchema.parse(req.body)));}catch(e){next(e);}};
export const update:RequestHandler=async(req,res,next)=>{try{res.json(await service.update(cid(req),req.params.id,destinationSchema.parse(req.body)));}catch(e){next(e);}};
export const remove:RequestHandler=async(req,res,next)=>{try{await service.remove(cid(req),req.params.id);res.status(204).send();}catch(e){next(e);}};
