import type {RequestHandler} from 'express';
import {AppError} from '../../shared/errors/AppError.js';
import {blogQuery,blogSchema} from './blog.schemas.js';
import * as s from './blog.service.js';
function cid(req:Parameters<RequestHandler>[0]){if(!req.auth)throw new AppError('UNAUTHORIZED','Authentication is required.',401);return req.auth.customerId;}
export const listPublic:RequestHandler=async(req,res,next)=>{try{res.json(await s.list(process.env.CUSTOMER_ID??'serendipity-sri-lanka',blogQuery.parse(req.query),true));}catch(e){next(e);}};
export const getPublic:RequestHandler=async(req,res,next)=>{try{res.json(await s.getPublic(process.env.CUSTOMER_ID??'serendipity-sri-lanka',req.params.slug));}catch(e){next(e);}};
export const listAdmin:RequestHandler=async(req,res,next)=>{try{res.json(await s.list(cid(req),blogQuery.parse(req.query),false));}catch(e){next(e);}};
export const getAdmin:RequestHandler=async(req,res,next)=>{try{res.json(await s.getAdmin(cid(req),req.params.id));}catch(e){next(e);}};
export const create:RequestHandler=async(req,res,next)=>{try{res.status(201).json(await s.create(cid(req),blogSchema.parse(req.body)));}catch(e){next(e);}};
export const update:RequestHandler=async(req,res,next)=>{try{res.json(await s.update(cid(req),req.params.id,blogSchema.parse(req.body)));}catch(e){next(e);}};
export const remove:RequestHandler=async(req,res,next)=>{try{await s.remove(cid(req),req.params.id);res.status(204).send();}catch(e){next(e);}};
