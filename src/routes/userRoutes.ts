import { Router } from 'express';
import { UserController } from '../controllers/userController.js';
import { requireAuth } from '../middleware/auth.js';

const router = Router();

// Public/Semi-public sync route (typically called after Clerk sign-in)
router.post('/sync', UserController.syncProfile);

// Protected routes
router.get('/profile', requireAuth, UserController.getProfile);

export default router;
