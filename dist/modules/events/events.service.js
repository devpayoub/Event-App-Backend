import { supabase, getUserClient } from '../../config/supabaseClient.js';
export class EventService {
    static async createEvent(token, userId, eventData) {
        console.log(`[EventService] Creating new event for user: ${userId}`, { ...eventData, token: '***' });
        const userClient = getUserClient(token);
        const { data, error } = await userClient
            .from('events')
            .insert([{ ...eventData, creator_id: userId }])
            .select()
            .single();
        if (error) {
            console.error(`[EventService] Error creating event for ${userId}:`, error.message, error.details);
            throw error;
        }
        console.log(`[EventService] Event created successfully: ${data.id}`);
        return data;
    }
    static async getAllEvents() {
        console.log('[EventService] Fetching all events');
        const { data, error } = await supabase
            .from('events')
            .select('*, creator:profiles(*)');
        if (error) {
            console.error('[EventService] Error fetching all events:', error.message);
            throw error;
        }
        console.log(`[EventService] Successfully fetched ${data?.length || 0} events`);
        return data;
    }
    static async getEvent(eventId) {
        console.log(`[EventService] Fetching event by ID: ${eventId}`);
        const { data, error } = await supabase
            .from('events')
            .select('*, creator:profiles(*)')
            .eq('id', eventId)
            .single();
        if (error) {
            console.error(`[EventService] Error fetching event ${eventId}:`, error.message);
            throw error;
        }
        console.log(`[EventService] Successfully fetched event ${eventId}`);
        return data;
    }
    static async updateEvent(token, eventId, userId, updates) {
        console.log(`[EventService] Updating event ${eventId} for user: ${userId}`, updates);
        const userClient = getUserClient(token);
        const { data, error } = await userClient
            .from('events')
            .update(updates)
            .eq('id', eventId)
            .eq('creator_id', userId) // Ownership check
            .select()
            .single();
        if (error) {
            console.error(`[EventService] Error updating event ${eventId}:`, error.message);
            throw error;
        }
        console.log(`[EventService] Event ${eventId} updated successfully`);
        return data;
    }
    static async deleteEvent(token, eventId, userId) {
        console.log(`[EventService] Deleting event ${eventId} for user: ${userId}`);
        const userClient = getUserClient(token);
        const { error } = await userClient
            .from('events')
            .delete()
            .eq('id', eventId)
            .eq('creator_id', userId);
        if (error) {
            console.error(`[EventService] Error deleting event ${eventId}:`, error.message);
            throw error;
        }
        console.log(`[EventService] Event ${eventId} deleted successfully`);
        return { success: true };
    }
    static async getCurrentMonthEvents() {
        console.log('[EventService] Fetching current month events');
        const startOfMonth = new Date();
        startOfMonth.setDate(1);
        const endOfMonth = new Date(startOfMonth.getFullYear(), startOfMonth.getMonth() + 1, 0);
        const { data, error } = await supabase
            .from('events')
            .select('*')
            .gte('date', startOfMonth.toISOString().split('T')[0])
            .lte('date', endOfMonth.toISOString().split('T')[0])
            .order('date', { ascending: true });
        if (error) {
            console.error('[EventService] Error fetching current month events:', error.message);
            throw error;
        }
        console.log(`[EventService] Successfully fetched ${data?.length || 0} events for current month`);
        return data;
    }
    static async getPopularEvents() {
        console.log('[EventService] Fetching popular events');
        const { data, error } = await supabase
            .from('events')
            .select('*')
            .limit(10)
            .order('created_at', { ascending: false });
        if (error) {
            console.error('[EventService] Error fetching popular events:', error.message);
            throw error;
        }
        console.log(`[EventService] Successfully fetched ${data?.length || 0} popular events`);
        return data;
    }
    static async getMyEvents(userId) {
        console.log(`[EventService] Fetching events for user: ${userId}`);
        const { data, error } = await supabase
            .from('events')
            .select('*')
            .eq('creator_id', userId)
            .order('date', { ascending: true });
        if (error) {
            console.error(`[EventService] Error fetching user events for ${userId}:`, error.message);
            throw error;
        }
        console.log(`[EventService] Successfully fetched ${data?.length || 0} events for user ${userId}`);
        return data;
    }
    static async getSavedEvents(userId) {
        console.log(`[EventService] Fetching saved events for user: ${userId}`);
        const { data, error } = await supabase
            .from('saved_events')
            .select('*, event:events(*)')
            .eq('user_id', userId);
        if (error) {
            console.error(`[EventService] Error fetching saved events for ${userId}:`, error.message);
            throw error;
        }
        // Flatten the result to return a list of events
        const events = data?.map(item => item.event).filter(e => e !== null) || [];
        console.log(`[EventService] Successfully fetched ${events.length} saved events for user ${userId}`);
        return events;
    }
    static async saveEvent(userId, eventId) {
        console.log(`[EventService] User ${userId} saving event ${eventId}`);
        const { data, error } = await supabase
            .from('saved_events')
            .insert([{ user_id: userId, event_id: eventId }])
            .select()
            .single();
        if (error) {
            console.error(`[EventService] Error saving event ${eventId} for user ${userId}:`, error.message);
            throw error;
        }
        return data;
    }
    static async unsaveEvent(userId, eventId) {
        console.log(`[EventService] User ${userId} unsaving event ${eventId}`);
        const { error } = await supabase
            .from('saved_events')
            .delete()
            .eq('user_id', userId)
            .eq('event_id', eventId);
        if (error) {
            console.error(`[EventService] Error unsaving event ${eventId} for user ${userId}:`, error.message);
            throw error;
        }
        return { success: true };
    }
}
//# sourceMappingURL=events.service.js.map