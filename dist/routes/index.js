import express from 'express';
import profileRoutes from '../modules/profile/profile.routes.js';
import eventRoutes from '../modules/events/events.routes.js';
import postRoutes from '../modules/posts/posts.routes.js';
import commentRoutes from '../modules/comments/comments.routes.js';
import searchRoutes from '../modules/search/search.routes.js';
import scheduleRoutes from '../modules/schedule/schedule.routes.js';
import uploadRoutes from '../modules/upload/upload.routes.js';
const router = express.Router();
router.use('/upload', uploadRoutes);
router.use('/profile', profileRoutes);
router.use('/events', eventRoutes);
router.use('/posts', postRoutes);
router.use('/comments', commentRoutes);
router.use('/search', searchRoutes);
router.use('/schedule', scheduleRoutes);
export default router;
//# sourceMappingURL=index.js.map