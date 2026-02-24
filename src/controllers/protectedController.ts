import { Response } from 'express';
import { sendResponse } from '../utils/response.js';
import asyncHandler from '../utils/asyncHandler.js';
import { STATUS_CODES } from '../constants/index.js';

export class ProtectedController {
    static getDashboardData = asyncHandler(async (req: any, res: Response) => {
        const dashboardItems = [
            'Analytics Overview',
            'Recent User Activity',
            'System Health Status',
            'Security Audit Logs'
        ];

        return sendResponse(res, STATUS_CODES.OK, 'Secure dashboard data retrieved', dashboardItems);
    });

    static getAdminData = asyncHandler(async (req: any, res: Response) => {
        return sendResponse(res, STATUS_CODES.OK, 'Admin-only data retrieved', {
            totalUsers: 150,
            revenue: '$12,400',
            activeSessions: 42
        });
    });
}
