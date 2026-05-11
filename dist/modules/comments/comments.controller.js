var _a;
import { CommentService } from './comments.service.js';
import { asyncHandler } from '../../middleware/error.middleware.js';
export class CommentController {
}
_a = CommentController;
CommentController.createComment = asyncHandler(async (req, res) => {
    const comment = await CommentService.createComment(req.token, req.user.id, req.body);
    res.status(201).json(comment);
});
CommentController.getPostComments = asyncHandler(async (req, res) => {
    const comments = await CommentService.getPostComments(req.params.postId);
    res.json(comments);
});
CommentController.deleteComment = asyncHandler(async (req, res) => {
    await CommentService.deleteComment(req.token, req.params.id, req.user.id);
    res.json({ message: 'Comment deleted successfully' });
});
//# sourceMappingURL=comments.controller.js.map