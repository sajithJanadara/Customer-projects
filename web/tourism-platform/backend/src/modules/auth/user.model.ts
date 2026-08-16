import { Schema, model } from 'mongoose';
import type { Role } from './auth.types.js';

const userSchema = new Schema({
  customerId: { type: String, required: true, index: true },
  email: { type: String, required: true, lowercase: true, trim: true },
  name: { type: String, required: true, trim: true },
  passwordHash: { type: String, required: true, select: false },
  role: { type: String, enum: ['ADMIN', 'EDITOR'], required: true, default: 'EDITOR' as Role },
  active: { type: Boolean, default: true, index: true }
}, { timestamps: true });

userSchema.index({ customerId: 1, email: 1 }, { unique: true });

export const UserModel = model('User', userSchema);
