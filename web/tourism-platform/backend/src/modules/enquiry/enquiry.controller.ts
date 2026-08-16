import type {RequestHandler} from 'express';
import {AppError} from '../../shared/errors/AppError.js';
import {createEnquirySchema,enquiryQuery,statusSchema} from './enquiry.schemas.js';
import * as s from './enquiry.service.js';
function cid(req:Parameters<RequestHandler>[0]){if(!req.auth)throw new AppError('UNAUTHORIZED','Authentication is required.',401);return req.auth.customerId;}
export const create:RequestHandler=async(req,res,next)=>{try{const input=createEnquirySchema.parse(req.body);res.status(201).json(await s.create(process.env.CUSTOMER_ID??'serendipity-sri-lanka',input));}catch(e){next(e);}};
export const listAdmin:RequestHandler=async(req,res,next)=>{try{res.json(await s.list(cid(req),enquiryQuery.parse(req.query)));}catch(e){next(e);}};
export const updateStatus:RequestHandler=async(req,res,next)=>{try{const {status}=statusSchema.parse(req.body);res.json(await s.updateStatus(cid(req),req.params.id,status));}catch(e){next(e);}};
