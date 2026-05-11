import { createClient } from '@supabase/supabase-js';
import dotenv from 'dotenv';
dotenv.config();
const supabaseUrl = process.env.SUPABASE_URL;
const supabaseKey = process.env.SUPABASE_KEY;
if (!supabaseUrl || !supabaseKey) {
    console.error('Missing SUPABASE_URL or SUPABASE_KEY');
    process.exit(1);
}
export const supabase = createClient(supabaseUrl, supabaseKey, {
    auth: {
        persistSession: false,
        autoRefreshToken: false,
    }
});
/**
 * Creates a Supabase client scoped to a specific user's JWT.
 * This is required for RLS policies like (auth.uid() = creator_id) to work.
 */
export const getUserClient = (token) => {
    return createClient(supabaseUrl, supabaseKey, {
        global: {
            headers: { Authorization: `Bearer ${token}` },
        },
        auth: {
            persistSession: false,
            autoRefreshToken: false,
        }
    });
};
// Storage Buckets
export const BUCKETS = {
    AVATARS: 'avatars',
    EVENT_COVERS: 'events-bucket' // Corrected to match the actual bucket name
};
//# sourceMappingURL=supabaseClient.js.map