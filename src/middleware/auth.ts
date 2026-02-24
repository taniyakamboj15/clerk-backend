import { ClerkExpressWithAuth } from '@clerk/clerk-sdk-node';
import { Response, NextFunction } from 'express';
import { sendError } from '../utils/response.js';
import { User } from '../models/User.js';
import { ROLES, STATUS_CODES } from '../constants/index.js';

export const authMiddleware = ClerkExpressWithAuth();

export const requireAuth = (req: any, res: Response, next: NextFunction) => {
  if (!req.auth?.userId) {
    return sendError(res, STATUS_CODES.UNAUTHORIZED, 'Unauthorized: No active session');
  }
  next();
};

export const requireAdmin = async (req: any, res: Response, next: NextFunction) => {
  try {
    const clerkId = req.auth?.userId;
    if (!clerkId) return sendError(res, STATUS_CODES.UNAUTHORIZED, 'Unauthorized');

    const user = await User.findOne({ clerkId });
    if (!user || user.role !== ROLES.ADMIN) {
      return sendError(res, STATUS_CODES.FORBIDDEN, 'Forbidden: Admin access required');
    }

    next();
  } catch (error) {
    return sendError(res, STATUS_CODES.INTERNAL_SERVER_ERROR, 'Internal Server Error during authorization');
  }
};
