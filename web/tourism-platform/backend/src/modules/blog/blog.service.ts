import {AppError} from '../../shared/errors/AppError.js';
import {paginate} from '../../shared/utils/pagination.js';
import {serialize,serializeMany} from '../../shared/utils/serialize.js';
import {BlogModel} from './blog.model.js';
import type {BlogInput} from './blog.schemas.js';

function filter(customerId:string,q:Record<string,unknown>,publicOnly=false){
  const f:Record<string,unknown>={customerId};
  if(publicOnly) f.status='PUBLISHED'; else if(q.status) f.status=q.status;
  if(q.category) f.category=q.category;
  return f;
}
export async function list(customerId:string,q:Record<string,unknown>,publicOnly:boolean){
 const p=await paginate(BlogModel,filter(customerId,q,publicOnly),q);
 return {...p,items:serializeMany(p.items as unknown as Record<string,unknown>[])};
}
export async function getPublic(customerId:string,slug:string){
 const x=await BlogModel.findOne({customerId,slug,status:'PUBLISHED'}).lean();
 if(!x) throw new AppError('BLOG_NOT_FOUND','Blog post was not found.',404);
 return serialize(x as unknown as Record<string,unknown>);
}
export async function getAdmin(customerId:string,id:string){
 const x=await BlogModel.findOne({_id:id,customerId}).lean();
 if(!x) throw new AppError('BLOG_NOT_FOUND','Blog post was not found.',404);
 return serialize(x as unknown as Record<string,unknown>);
}
export async function create(customerId:string,input:BlogInput){
 const data={...input,customerId,publishedAt:input.status==='PUBLISHED'?(input.publishedAt??new Date()):undefined};
 const x=await BlogModel.create(data);
 return serialize(x.toObject() as unknown as Record<string,unknown>);
}
export async function update(customerId:string,id:string,input:BlogInput){
 const data={...input,customerId,publishedAt:input.status==='PUBLISHED'?(input.publishedAt??new Date()):undefined};
 const x=await BlogModel.findOneAndUpdate({_id:id,customerId},data,{new:true,runValidators:true}).lean();
 if(!x) throw new AppError('BLOG_NOT_FOUND','Blog post was not found.',404);
 return serialize(x as unknown as Record<string,unknown>);
}
export async function remove(customerId:string,id:string){
 const r=await BlogModel.deleteOne({_id:id,customerId});
 if(!r.deletedCount) throw new AppError('BLOG_NOT_FOUND','Blog post was not found.',404);
}
