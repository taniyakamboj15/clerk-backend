import { Document } from 'mongoose';
import { ROLES } from '../constants/index.js';

export interface IUser extends Document {
    clerkId: string;
    email: string;
    firstName?: string;
    lastName?: string;
    role: typeof ROLES[keyof typeof ROLES];
    createdAt: Date;
    updatedAt: Date;
}
