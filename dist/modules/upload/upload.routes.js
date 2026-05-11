import express from 'express';
import multer from 'multer';
import { UploadController } from './upload.controller.js';
import { authenticateToken } from '../../middleware/auth.middleware.js';
const router = express.Router();
const storage = multer.memoryStorage();
const upload = multer({
    storage,
    limits: {
        fileSize: 5 * 1024 * 1024 // 5MB limit
    }
});
// Using 'image' as the field name for the file
router.post('/image', authenticateToken, upload.single('image'), UploadController.uploadImage);
export default router;
//# sourceMappingURL=upload.routes.js.map