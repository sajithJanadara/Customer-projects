import { AppError } from '../../shared/errors/AppError.js';
import { paginate } from '../../shared/utils/pagination.js';
import { serialize, serializeMany } from '../../shared/utils/serialize.js';
import { DestinationModel } from './destination.model.js';
import type { DestinationInput } from './destination.schemas.js';

function filter(customerId: string, q: Record<string, unknown>, publicOnly = false) {
  const f: Record<string, unknown> = { customerId };
  if (publicOnly) f.status = 'PUBLISHED';
  else if (q.status) f.status = q.status;
  if (q.region) f.region = q.region;
  if (q.search) {
    const s = String(q.search).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    f.$or = [{ name: new RegExp(s,'i') }, { teaser: new RegExp(s,'i') }];
  }
  return f;
}

export async function list(customerId: string, q: Record<string, unknown>, publicOnly: boolean) {
  const p = await paginate(DestinationModel, filter(customerId,q,publicOnly), q);
  return { ...p, items: serializeMany(p.items as unknown as Record<string,unknown>[]) };
}
export async function getPublic(customerId: string, slug: string) {
  const d = await DestinationModel.findOne({ customerId, slug, status:'PUBLISHED' }).lean();
  if (!d) throw new AppError('DESTINATION_NOT_FOUND','Destination was not found.',404);
  return serialize(d as unknown as Record<string,unknown>);
}
export async function getAdmin(customerId: string,id:string) {
  const d = await DestinationModel.findOne({_id:id,customerId}).lean();
  if (!d) throw new AppError('DESTINATION_NOT_FOUND','Destination was not found.',404);
  return serialize(d as unknown as Record<string,unknown>);
}
export async function create(customerId:string,input:DestinationInput) {
  const d=await DestinationModel.create({...input,customerId});
  return serialize(d.toObject() as unknown as Record<string,unknown>);
}
export async function update(customerId:string,id:string,input:DestinationInput) {
  const d=await DestinationModel.findOneAndUpdate({_id:id,customerId},{...input,customerId},{new:true,runValidators:true}).lean();
  if(!d) throw new AppError('DESTINATION_NOT_FOUND','Destination was not found.',404);
  return serialize(d as unknown as Record<string,unknown>);
}
export async function remove(customerId:string,id:string) {
  const r=await DestinationModel.deleteOne({_id:id,customerId});
  if(!r.deletedCount) throw new AppError('DESTINATION_NOT_FOUND','Destination was not found.',404);
}
