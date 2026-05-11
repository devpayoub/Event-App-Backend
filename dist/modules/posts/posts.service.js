import { supabase, getUserClient } from '../../config/supabaseClient.js';
export class PostService {
    static async createPost(token, userId, postData) {
        console.log(`[PostService] Creating post for user: ${userId}`, postData);
        const userClient = getUserClient(token);
        const { data, error } = await userClient
            .from('posts')
            .insert([{ ...postData, author_id: userId }])
            .select()
            .single();
        if (error) {
            console.error(`[PostService] Error creating post for ${userId}:`, error.message, error.details);
            throw error;
        }
        console.log(`[PostService] Post created successfully: ${data.id}`);
        return data;
    }
    static async getFeed(page = 1, limit = 10) {
        const from = (page - 1) * limit;
        const to = from + limit - 1;
        const { data, error } = await supabase
            .from('posts')
            .select(`
        *,
        author:profiles(username, full_name, avatar_url),
        event:events(id, name, cover_url, category),
        comments(count)
      `)
            .order('created_at', { ascending: false })
            .range(from, to);
        if (error)
            throw error;
        return data;
    }
    static async getEventPosts(eventId) {
        const { data, error } = await supabase
            .from('posts')
            .select(`
        *,
        author:profiles(username, full_name, avatar_url),
        comments(count)
      `)
            .eq('event_id', eventId)
            .order('created_at', { ascending: false });
        if (error)
            throw error;
        return data;
    }
    static async deletePost(token, postId, userId) {
        console.log(`[PostService] Deleting post ${postId} for user: ${userId}`);
        const userClient = getUserClient(token);
        const { error } = await userClient
            .from('posts')
            .delete()
            .eq('id', postId)
            .eq('author_id', userId);
        if (error) {
            console.error(`[PostService] Error deleting post ${postId}:`, error.message);
            throw error;
        }
        console.log(`[PostService] Post ${postId} deleted successfully`);
        return { success: true };
    }
}
//# sourceMappingURL=posts.service.js.map