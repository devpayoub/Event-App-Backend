import type { Request, Response } from 'express';
export declare class EventController {
    static create: (req: Request, res: Response, next: import("express").NextFunction) => void;
    static getOne: (req: Request, res: Response, next: import("express").NextFunction) => void;
    static update: (req: Request, res: Response, next: import("express").NextFunction) => void;
    static delete: (req: Request, res: Response, next: import("express").NextFunction) => void;
    static getCurrentMonth: (req: Request, res: Response, next: import("express").NextFunction) => void;
    static getPopular: (req: Request, res: Response, next: import("express").NextFunction) => void;
    static getMyEvents: (req: Request, res: Response, next: import("express").NextFunction) => void;
    static getSavedEvents: (req: Request, res: Response, next: import("express").NextFunction) => void;
    static save: (req: Request, res: Response, next: import("express").NextFunction) => void;
    static unsave: (req: Request, res: Response, next: import("express").NextFunction) => void;
}
//# sourceMappingURL=events.controller.d.ts.map