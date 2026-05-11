import express from 'express';
import { EventController } from './events.controller.js';
import { authenticateToken } from '../../middleware/auth.middleware.js';
const router = express.Router();
// Public routes
router.get('/popular', EventController.getPopular);
router.get('/month/current', EventController.getCurrentMonth);
router.get('/me', authenticateToken, EventController.getMyEvents);
router.get('/saved', authenticateToken, EventController.getSavedEvents);
router.get('/:id', EventController.getOne);
// Protected routes
router.post('/', authenticateToken, EventController.create);
router.patch('/:id', authenticateToken, EventController.update);
router.delete('/:id', authenticateToken, EventController.delete);
router.post('/:id/save', authenticateToken, EventController.save);
router.delete('/:id/save', authenticateToken, EventController.unsave);
export default router;
//# sourceMappingURL=events.routes.js.map