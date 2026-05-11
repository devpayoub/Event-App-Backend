import type { Request, Response } from 'express';
import { CommentService } from './comments.service.js';
import type { AuthRequest } from '../../middleware/auth.middleware.js';
import { asyncHandler } from '../../middleware/error.middleware.js';

export class CommentController {
  static createComment = asyncHandler(async (req: AuthRequest, res: Response) => {
    const comment = await CommentService.createComment(req.token!, req.user!.id, req.body);
    res.status(201).json(comment);
  });

  static getPostComments = asyncHandler(async (req: Request, res: Response) => {
    const comments = await CommentService.getPostComments(req.params.postId as string);
    res.json(comments);
  });

  static deleteComment = asyncHandler(async (req: AuthRequest, res: Response) => {
    await CommentService.deleteComment(req.token!, req.params.id as string, req.user!.id);
    res.json({ message: 'Comment deleted successfully' });
  });
}
