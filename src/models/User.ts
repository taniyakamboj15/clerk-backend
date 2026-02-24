import { Schema, model } from 'mongoose';
import { IUser } from '../types/index.js';
import { ROLES } from '../constants/index.js';

const userSchema = new Schema<IUser>(
  {
    clerkId: {
      type: String,
      required: true,
      unique: true,
    },
    email: {
      type: String,
      required: true,
      unique: true,
    },
    firstName: String,
    lastName: String,
    role: {
      type: String,
      enum: Object.values(ROLES),
      default: ROLES.USER,
    },
  },
  {
    timestamps: true,
  }
);

export const User = model<IUser>('User', userSchema);
