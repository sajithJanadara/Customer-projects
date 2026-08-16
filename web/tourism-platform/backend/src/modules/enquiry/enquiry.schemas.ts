import {z} from 'zod';
export const createEnquirySchema=z.object({
 name:z.string().min(2).max(120),
 email:z.string().email(),
 phone:z.string().max(50).optional(),
 travelType:z.string().max(80).optional(),
 message:z.string().min(5).max(5000),
 preferredStartDate:z.coerce.date().optional(),
 preferredEndDate:z.coerce.date().optional(),
 travellers:z.coerce.number().int().positive().max(500).optional()
});
export const enquiryQuery=z.object({page:z.coerce.number().int().positive().optional(),limit:z.coerce.number().int().positive().max(100).optional(),status:z.enum(['NEW','IN_PROGRESS','CONTACTED','CLOSED']).optional(),search:z.string().max(100).optional()});
export const statusSchema=z.object({status:z.enum(['NEW','IN_PROGRESS','CONTACTED','CLOSED'])});
export type EnquiryInput=z.infer<typeof createEnquirySchema>;
