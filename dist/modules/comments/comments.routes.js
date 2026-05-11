import { Router } from 'express';
import { CommentController } from './comments.controller.js';
import { authenticateToken } from '../../middleware/auth.middleware.js';
const router = Router();
// Public routes
router.get('/post/:postId', CommentController.getPostComments);
// Protected routes
router.post('/', authenticateToken, CommentController.createComment);
router.delete('/:id', authenticateToken, CommentController.deleteComment);
export default router;
//# sourceMappingURL=comments.routes.js.map