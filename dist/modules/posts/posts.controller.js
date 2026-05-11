var _a;
import { PostService } from './posts.service.js';
import { asyncHandler } from '../../middleware/error.middleware.js';
export class PostController {
}
_a = PostController;
PostController.createPost = asyncHandler(async (req, res) => {
    const post = await PostService.createPost(req.token, req.user.id, req.body);
    res.status(201).json(post);
});
PostController.getFeed = asyncHandler(async (req, res) => {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const feed = await PostService.getFeed(page, limit);
    res.json(feed);
});
PostController.getEventPosts = asyncHandler(async (req, res) => {
    const posts = await PostService.getEventPosts(req.params.id);
    res.json(posts);
});
PostController.deletePost = asyncHandler(async (req, res) => {
    await PostService.deletePost(req.token, req.params.id, req.user.id);
    res.json({ message: 'Post deleted successfully' });
});
//# sourceMappingURL=posts.controller.js.map