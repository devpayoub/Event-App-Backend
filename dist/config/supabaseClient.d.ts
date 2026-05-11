export declare const supabase: import("@supabase/supabase-js").SupabaseClient<any, "public", "public", any, any>;
/**
 * Creates a Supabase client scoped to a specific user's JWT.
 * This is required for RLS policies like (auth.uid() = creator_id) to work.
 */
export declare const getUserClient: (token: string) => import("@supabase/supabase-js").SupabaseClient<any, "public", "public", any, any>;
export declare const BUCKETS: {
    AVATARS: string;
    EVENT_COVERS: string;
};
//# sourceMappingURL=supabaseClient.d.ts.map