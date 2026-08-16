import { Schema, model } from 'mongoose';

const mediaSchema = new Schema({
  url: { type: String, required: true },
  alt: { type: String, default: '' },
  width: Number,
  height: Number,
  mimeType: String,
  sizeBytes: Number
}, { _id: true });

const seasonSchema = new Schema({
  name: { type: String, required: true, trim: true },
  startDate: { type: Date, required: true },
  endDate: { type: Date, required: true },
  currency: { type: String, required: true, uppercase: true, minlength: 3, maxlength: 3 },
  pricePerPerson: { type: Number, required: true, min: 0 },
  minPax: { type: Number, required: true, min: 1 },
  maxPax: { type: Number, required: true, min: 1 },
  childPrice: { type: Number, min: 0 },
  singleSupplement: { type: Number, min: 0 },
  status: { type: String, enum: ['ACTIVE', 'INACTIVE'], default: 'ACTIVE' }
}, { _id: true });

const itinerarySchema = new Schema({
  day: { type: Number, required: true, min: 1 },
  title: { type: String, required: true },
  description: { type: String, required: true },
  location: String,
  activities: [String],
  accommodation: String,
  meals: [String]
}, { _id: true });

const tourSchema = new Schema({
  customerId: { type: String, required: true, index: true },
  slug: { type: String, required: true, trim: true },
  title: { type: String, required: true, trim: true },
  summary: { type: String, required: true },
  description: { type: String, required: true },
  durationDays: { type: Number, required: true, min: 1 },
  tourType: { type: String, required: true },
  status: { type: String, enum: ['DRAFT', 'PUBLISHED'], default: 'DRAFT', index: true },
  featured: { type: Boolean, default: false, index: true },
  heroImage: { type: mediaSchema, default: () => ({ url: '', alt: '' }) },
  gallery: { type: [mediaSchema], default: [] },
  seasons: { type: [seasonSchema], default: [] },
  itinerary: { type: [itinerarySchema], default: [] },
  inclusions: { type: [String], default: [] },
  exclusions: { type: [String], default: [] },
  seo: { title: String, description: String, canonicalUrl: String }
}, { timestamps: true, optimisticConcurrency: true });

tourSchema.index({ customerId: 1, slug: 1 }, { unique: true });
tourSchema.index({ customerId: 1, status: 1, updatedAt: -1 });

export const TourModel = model('Tour', tourSchema);
