var _a;
import { ProfileService } from './profile.service.js';
import { asyncHandler } from '../../middleware/error.middleware.js';
export class ProfileController {
}
_a = ProfileController;
ProfileController.getMe = asyncHandler(async (req, res) => {
    const userId = req.user.id;
    const profile = await ProfileService.getProfile(userId);
    res.json(profile);
});
ProfileController.updateMe = asyncHandler(async (req, res) => {
    const userId = req.user.id;
    const updates = req.body;
    const profile = await ProfileService.updateProfile(userId, updates);
    res.json(profile);
});
//# sourceMappingURL=profile.controller.js.map