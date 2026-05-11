import { supabase } from '../../config/supabaseClient.js';
export class ProfileService {
    static async getProfile(userId) {
        console.log(`[ProfileService] Fetching profile for user: ${userId}`);
        const { data, error } = await supabase
            .from('profiles')
            .select('*')
            .eq('id', userId)
            .single();
        if (error) {
            console.error(`[ProfileService] Error fetching profile for ${userId}:`, error.message);
            throw error;
        }
        console.log(`[ProfileService] Profile found for user: ${userId}`);
        return data;
    }
    static async updateProfile(userId, updates) {
        console.log(`[ProfileService] Updating profile for user: ${userId}`, updates);
        const { data, error } = await supabase
            .from('profiles')
            .update(updates)
            .eq('id', userId)
            .select()
            .single();
        if (error) {
            console.error(`[ProfileService] Error updating profile for ${userId}:`, error.message);
            throw error;
        }
        console.log(`[ProfileService] Profile updated successfully for user: ${userId}`);
        return data;
    }
}
//# sourceMappingURL=profile.service.js.map