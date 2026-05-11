export declare class EventService {
    static createEvent(token: string, userId: string, eventData: any): Promise<any>;
    static getAllEvents(): Promise<any[]>;
    static getEvent(eventId: string): Promise<any>;
    static updateEvent(token: string, eventId: string, userId: string, updates: any): Promise<any>;
    static deleteEvent(token: string, eventId: string, userId: string): Promise<{
        success: boolean;
    }>;
    static getCurrentMonthEvents(): Promise<any[]>;
    static getPopularEvents(): Promise<any[]>;
    static getMyEvents(userId: string): Promise<any[]>;
    static getSavedEvents(userId: string): Promise<any[]>;
    static saveEvent(userId: string, eventId: string): Promise<any>;
    static unsaveEvent(userId: string, eventId: string): Promise<{
        success: boolean;
    }>;
}
//# sourceMappingURL=events.service.d.ts.map