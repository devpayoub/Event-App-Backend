export declare class CommentService {
    static createComment(token: string, userId: string, commentData: {
        post_id: string;
        content: string;
    }): Promise<any>;
    static getPostComments(postId: string): Promise<any[]>;
    static deleteComment(token: string, commentId: string, userId: string): Promise<{
        success: boolean;
    }>;
}
//# sourceMappingURL=comments.service.d.ts.map