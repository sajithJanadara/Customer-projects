import type {RequestHandler} from 'express';
import {TourModel} from '../tour/tour.model.js';
import {DestinationModel} from '../destination/destination.model.js';
import {BlogModel} from '../blog/blog.model.js';
import {EnquiryModel} from '../enquiry/enquiry.model.js';
import {AppError} from '../../shared/errors/AppError.js';

export const summary:RequestHandler=async(req,res,next)=>{
 try{
  if(!req.auth)throw new AppError('UNAUTHORIZED','Authentication is required.',401);
  const customerId=req.auth.customerId;
  const since=new Date(Date.now()-7*24*60*60*1000);
  const [tours,destinations,blogPosts,enquiries,newEnquiries]=await Promise.all([
   TourModel.countDocuments({customerId}),
   DestinationModel.countDocuments({customerId}),
   BlogModel.countDocuments({customerId}),
   EnquiryModel.countDocuments({customerId}),
   EnquiryModel.countDocuments({customerId,createdAt:{$gte:since},status:'NEW'})
  ]);
  res.json({tours,destinations,blogPosts,enquiries,newEnquiries});
 }catch(e){next(e);}
};
