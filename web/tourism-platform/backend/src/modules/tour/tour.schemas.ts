import { z } from 'zod';

const media = z.object({
  id: z.string().optional(),
  url: z.string().min(1),
  alt: z.string().default(''),
  width: z.number().int().positive().optional(),
  height: z.number().int().positive().optional(),
  mimeType: z.string().optional(),
  sizeBytes: z.number().int().nonnegative().optional()
});

const season = z.object({
  name: z.string().min(1).max(100),
  startDate: z.coerce.date(),
  endDate: z.coerce.date(),
  currency: z.string().length(3).transform(v => v.toUpperCase()),
  pricePerPerson: z.number().nonnegative(),
  minPax: z.number().int().positive(),
  maxPax: z.number().int().positive(),
  childPrice: z.number().nonnegative().optional(),
  singleSupplement: z.number().nonnegative().optional(),
  status: z.enum(['ACTIVE', 'INACTIVE']).default('ACTIVE')
});

const itinerary = z.object({
  day: z.coerce.number().int().positive(),
  title: z.string().min(1),
  description: z.string().min(1),
  location: z.string().optional(),
  activities: z.array(z.string()).default([]),
  accommodation: z.string().optional(),
  meals: z.array(z.string()).default([])
});

export const createTourSchema = z.object({
  customerId: z.string().min(1).optional(),
  slug: z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/),
  title: z.string().min(1).max(200),
  summary: z.string().min(1).max(500),
  description: z.string().min(1),
  durationDays: z.number().int().positive(),
  tourType: z.enum(['Adventure','Cultural','Beach','Wildlife','Family','Honeymoon','Luxury','Wellness','Custom']),
  status: z.enum(['DRAFT','PUBLISHED']).default('DRAFT'),
  featured: z.boolean().default(false),
  heroImage: media.default({ url: '', alt: '' }),
  gallery: z.array(media).default([]),
  seasons: z.array(season).default([]),
  itinerary: z.array(itinerary).default([]),
  inclusions: z.array(z.string()).default([]),
  exclusions: z.array(z.string()).default([]),
  seo: z.object({
    title: z.string().optional(),
    description: z.string().optional(),
    canonicalUrl: z.string().url().optional()
  }).optional()
});

export const tourQuerySchema = z.object({
  page: z.coerce.number().int().positive().optional(),
  limit: z.coerce.number().int().positive().max(100).optional(),
  type: z.string().optional(),
  search: z.string().max(100).optional(),
  status: z.enum(['DRAFT','PUBLISHED']).optional()
});

export type CreateTourInput = z.infer<typeof createTourSchema>;
