import { supabase, getUserClient } from '../../config/supabaseClient.js';

export class CommentService {
  static async createComment(token: string, userId: string, commentData: { post_id: string; content: string }) {
    console.log(`[CommentService] Creating comment for user: ${userId}`, commentData);
    const userClient = getUserClient(token);
    const { data, error } = await userClient
      .from('comments')
      .insert([{ ...commentData, author_id: userId }])
      .select()
      .single();

    if (error) {
      console.error(`[CommentService] Error creating comment for ${userId}:`, error.message, error.details);
      throw error;
    }
    console.log(`[CommentService] Comment created successfully: ${data.id}`);
    return data;
  }

  static async getPostComments(postId: string) {
    const { data, error } = await supabase
      .from('comments')
      .select(`
        *,
        author:profiles(username, full_name, avatar_url)
      `)
      .eq('post_id', postId)
      .order('created_at', { ascending: true });

    if (error) throw error;
    return data;
  }

  static async deleteComment(token: string, commentId: string, userId: string) {
    console.log(`[CommentService] Deleting comment ${commentId} for user: ${userId}`);
    const userClient = getUserClient(token);
    const { error } = await userClient
      .from('comments')
      .delete()
      .eq('id', commentId)
      .eq('author_id', userId);

    if (error) {
      console.error(`[CommentService] Error deleting comment ${commentId}:`, error.message);
      throw error;
    }
    console.log(`[CommentService] Comment ${commentId} deleted successfully`);
    return { success: true };
  }
}
