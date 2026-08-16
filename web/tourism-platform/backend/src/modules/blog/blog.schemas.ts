import { z } from 'zod';
const media=z.object({id:z.string().optional(),url:z.string(),alt:z.string().default(''),width:z.number().int().positive().optional(),height:z.number().int().positive().optional(),mimeType:z.string().optional(),sizeBytes:z.number().int().nonnegative().optional()});
export const blogSchema=z.object({
  title:z.string().min(1).max(200),
  slug:z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/),
  category:z.string().min(1).max(80),
  excerpt:z.string().min(1).max(500),
  content:z.string().min(1),
  heroImage:media.default({url:'',alt:''}),
  status:z.enum(['DRAFT','PUBLISHED']).default('DRAFT'),
  publishedAt:z.coerce.date().optional()
});
export const blogQuery=z.object({page:z.coerce.number().int().positive().optional(),limit:z.coerce.number().int().positive().max(100).optional(),status:z.enum(['DRAFT','PUBLISHED']).optional(),category:z.string().optional()});
export type BlogInput=z.infer<typeof blogSchema>;
