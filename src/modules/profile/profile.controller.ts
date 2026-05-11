import type { Response } from 'express';
import type { AuthRequest } from '../../middleware/auth.middleware.js';
import { ProfileService } from './profile.service.js';
import { asyncHandler } from '../../middleware/error.middleware.js';

export class ProfileController {
  static getMe = asyncHandler(async (req: AuthRequest, res: Response) => {
    const userId = req.user!.id;
    const profile = await ProfileService.getProfile(userId);
    res.json(profile);
  });

  static updateMe = asyncHandler(async (req: AuthRequest, res: Response) => {
    const userId = req.user!.id;
    const updates = req.body;
    const profile = await ProfileService.updateProfile(userId, updates);
    res.json(profile);
  });
}
