import { z } from 'zod';

const media = z.object({
  id: z.string().optional(),
  url: z.string(),
  alt: z.string().default(''),
  width: z.number().int().positive().optional(),
  height: z.number().int().positive().optional(),
  mimeType: z.string().optional(),
  sizeBytes: z.number().int().nonnegative().optional()
});

export const destinationSchema = z.object({
  name: z.string().min(1).max(160),
  slug: z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/),
  region: z.string().min(1).max(100),
  teaser: z.string().min(1).max(500),
  description: z.string().min(1),
  heroImage: media.default({ url: '', alt: '' }),
  gallery: z.array(media).default([]),
  thingsToDo: z.array(z.string()).default([]),
  bestTime: z.string().default(''),
  nearby: z.array(z.string()).default([]),
  status: z.enum(['DRAFT','PUBLISHED']).default('PUBLISHED')
});

export const destinationQuery = z.object({
  page: z.coerce.number().int().positive().optional(),
  limit: z.coerce.number().int().positive().max(100).optional(),
  region: z.string().optional(),
  search: z.string().optional(),
  status: z.enum(['DRAFT','PUBLISHED']).optional()
});

export type DestinationInput = z.infer<typeof destinationSchema>;
