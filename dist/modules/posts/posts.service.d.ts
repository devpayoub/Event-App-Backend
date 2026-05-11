export declare class PostService {
    static createPost(token: string, userId: string, postData: {
        event_id: string;
        content: string;
    }): Promise<any>;
    static getFeed(page?: number, limit?: number): Promise<any[]>;
    static getEventPosts(eventId: string): Promise<any[]>;
    static deletePost(token: string, postId: string, userId: string): Promise<{
        success: boolean;
    }>;
}
//# sourceMappingURL=posts.service.d.ts.map