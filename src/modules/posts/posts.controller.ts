import type { Request, Response } from 'express';
import { PostService } from './posts.service.js';
import type { AuthRequest } from '../../middleware/auth.middleware.js';
import { asyncHandler } from '../../middleware/error.middleware.js';

export class PostController {
  static createPost = asyncHandler(async (req: AuthRequest, res: Response) => {
    const post = await PostService.createPost(req.token!, req.user!.id, req.body);
    res.status(201).json(post);
  });

  static getFeed = asyncHandler(async (req: Request, res: Response) => {
    const page = parseInt(req.query.page as string) || 1;
    const limit = parseInt(req.query.limit as string) || 10;
    const feed = await PostService.getFeed(page, limit);
    res.json(feed);
  });

  static getEventPosts = asyncHandler(async (req: Request, res: Response) => {
    const posts = await PostService.getEventPosts(req.params.id as string);
    res.json(posts);
  });

  static deletePost = asyncHandler(async (req: AuthRequest, res: Response) => {
    await PostService.deletePost(req.token!, req.params.id as string, req.user!.id);
    res.json({ message: 'Post deleted successfully' });
  });
}
