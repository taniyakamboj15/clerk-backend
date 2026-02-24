import { Response } from 'express';
import { UserService } from '../services/userService.js';
import { sendResponse, sendError } from '../utils/response.js';
import asyncHandler from '../utils/asyncHandler.js';
import { STATUS_CODES } from '../constants/index.js';

export class UserController {
    /**
     * Sync user data after frontend login
     */
    static syncProfile = asyncHandler(async (req: any, res: Response) => {
        const { clerkId, email, firstName, lastName } = req.body;

        if (!clerkId || !email) {
            return sendError(res, STATUS_CODES.BAD_REQUEST, 'Clerk ID and Email are required');
        }

        const user = await UserService.syncUser(clerkId, email, firstName, lastName);
        return sendResponse(res, STATUS_CODES.OK, 'Profile synced successfully', user);
    });

    /**
     * Get current user profile
     */
    static getProfile = asyncHandler(async (req: any, res: Response) => {
        const clerkId = req.auth?.userId;
        if (!clerkId) return sendError(res, STATUS_CODES.UNAUTHORIZED, 'Unauthorized');

        const user = await UserService.getUserByClerkId(clerkId);
        if (!user) return sendError(res, STATUS_CODES.NOT_FOUND, 'User not found in local database');

        return sendResponse(res, STATUS_CODES.OK, 'Profile retrieved', user);
    });
}
