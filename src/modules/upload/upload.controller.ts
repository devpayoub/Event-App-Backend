import type { Response } from 'express';
import type { AuthRequest } from '../../middleware/auth.middleware.js';
import { createClient } from '@supabase/supabase-js';
import { asyncHandler } from '../../middleware/error.middleware.js';

const SUPABASE_URL = process.env.SUPABASE_URL!;
const SUPABASE_KEY = process.env.SUPABASE_KEY!;

// Only one bucket exists: 'events-bucket'
const BUCKET = 'events-bucket';

export class UploadController {
  static uploadImage = asyncHandler(async (req: AuthRequest, res: Response) => {
    const file = req.file;
    const { folder = 'general' } = req.body;

    console.log(`[upload] Request received. Folder: ${folder}, File: ${file?.originalname}`);

    if (!file) {
      console.error('[upload] No file found in request');
      return res.status(400).json({ message: 'No image file provided' });
    }

    if (!req.token) {
      console.error('[upload] No token found in request');
      return res.status(401).json({ message: 'Unauthorized: No token provided' });
    }

    // Create a Supabase client scoped to the user's JWT so RLS INSERT policy passes
    const userClient = createClient(SUPABASE_URL, SUPABASE_KEY, {
      global: {
        headers: { Authorization: `Bearer ${req.token}` },
      },
      auth: { persistSession: false, autoRefreshToken: false },
    });

    const fileExt = file.originalname.split('.').pop() ?? 'jpg';
    const fileName = `${folder}/${Date.now()}_${Math.random().toString(36).substring(7)}.${fileExt}`;

    console.log(`[upload] Attempting to upload to Supabase: ${fileName}`);

    const { data, error } = await userClient.storage
      .from(BUCKET)
      .upload(fileName, file.buffer, {
        contentType: file.mimetype,
        upsert: false,
      });

    if (error) {
      console.error('[upload] Supabase upload error:', JSON.stringify(error, null, 2));
      return res.status(500).json({ 
        message: 'Storage upload failed', 
        error: error.message,
        details: error
      });
    }

    const { data: { publicUrl } } = userClient.storage
      .from(BUCKET)
      .getPublicUrl(fileName);

    console.log(`[upload] Successfully uploaded. Public URL: ${publicUrl}`);
    res.json({ url: publicUrl, path: data.path });
  });
}
