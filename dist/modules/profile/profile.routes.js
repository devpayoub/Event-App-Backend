import express from 'express';
import { ProfileController } from './profile.controller.js';
import { authenticateToken } from '../../middleware/auth.middleware.js';
const router = express.Router();
router.get('/me', authenticateToken, ProfileController.getMe);
router.patch('/', authenticateToken, ProfileController.updateMe);
export default router;
//# sourceMappingURL=profile.routes.js.map