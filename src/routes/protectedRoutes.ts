import { Router } from 'express';
import { ProtectedController } from '../controllers/protectedController.js';
import { requireAuth, requireAdmin } from '../middleware/auth.js';

const router = Router();

// All routes here require authentication
router.use(requireAuth);

router.get('/dashboard', ProtectedController.getDashboardData);
router.get('/admin', requireAdmin, ProtectedController.getAdminData);

export default router;
