import {AppError} from '../../shared/errors/AppError.js';
import {paginate} from '../../shared/utils/pagination.js';
import {serialize,serializeMany} from '../../shared/utils/serialize.js';
import {EnquiryModel} from './enquiry.model.js';
import {sendEnquiryNotification} from './email.service.js';
import type {EnquiryInput} from './enquiry.schemas.js';

export async function create(customerId:string,input:EnquiryInput){
 const x=await EnquiryModel.create({...input,customerId});
 await sendEnquiryNotification(input);
 return serialize(x.toObject() as unknown as Record<string,unknown>);
}
export async function list(customerId:string,q:Record<string,unknown>){
 const f:Record<string,unknown>={customerId};
 if(q.status)f.status=q.status;
 if(q.search){const s=String(q.search).replace(/[.*+?^${}()|[\]\\]/g,'\\$&');f.$or=[{name:new RegExp(s,'i')},{email:new RegExp(s,'i')},{message:new RegExp(s,'i')}];}
 const p=await paginate(EnquiryModel,f,q);
 return {...p,items:serializeMany(p.items as unknown as Record<string,unknown>[])};
}
export async function updateStatus(customerId:string,id:string,status:'NEW'|'IN_PROGRESS'|'CONTACTED'|'CLOSED'){
 const x=await EnquiryModel.findOneAndUpdate({_id:id,customerId},{status},{new:true}).lean();
 if(!x)throw new AppError('ENQUIRY_NOT_FOUND','Enquiry was not found.',404);
 return serialize(x as unknown as Record<string,unknown>);
}
