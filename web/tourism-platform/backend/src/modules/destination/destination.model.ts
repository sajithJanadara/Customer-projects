import { Schema, model } from 'mongoose';

const media = new Schema({
  url: { type: String, required: true },
  alt: { type: String, default: '' },
  width: Number,
  height: Number,
  mimeType: String,
  sizeBytes: Number
}, { _id: true });

const schema = new Schema({
  customerId: { type: String, required: true, index: true },
  name: { type: String, required: true, trim: true },
  slug: { type: String, required: true, trim: true },
  region: { type: String, required: true },
  teaser: { type: String, required: true },
  description: { type: String, required: true },
  heroImage: { type: media, default: () => ({ url: '', alt: '' }) },
  gallery: { type: [media], default: [] },
  thingsToDo: { type: [String], default: [] },
  bestTime: { type: String, default: '' },
  nearby: { type: [String], default: [] },
  status: { type: String, enum: ['DRAFT','PUBLISHED'], default: 'PUBLISHED', index: true }
}, { timestamps: true });

schema.index({ customerId: 1, slug: 1 }, { unique: true });
schema.index({ customerId: 1, status: 1, updatedAt: -1 });

export const DestinationModel = model('Destination', schema);
