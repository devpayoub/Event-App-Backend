import { Router } from 'express';
import { PostController } from './posts.controller.js';
import { CommentController } from '../comments/comments.controller.js';
import { authenticateToken } from '../../middleware/auth.middleware.js';
const router = Router();
// Public routes
router.get('/', PostController.getFeed);
router.get('/event/:id', PostController.getEventPosts);
router.get('/:postId/comments', CommentController.getPostComments);
// Protected routes
router.post('/', authenticateToken, PostController.createPost);
router.delete('/:id', authenticateToken, PostController.deletePost);
export default router;
//# sourceMappingURL=posts.routes.js.map