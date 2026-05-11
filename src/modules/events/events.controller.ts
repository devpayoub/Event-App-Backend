import type { Request, Response } from 'express';
import type { AuthRequest } from '../../middleware/auth.middleware.js';
import { EventService } from './events.service.js';
import { asyncHandler } from '../../middleware/error.middleware.js';

export class EventController {
  static create = asyncHandler(async (req: AuthRequest, res: Response) => {
    const userId = req.user!.id;
    const event = await EventService.createEvent(req.token!, userId, req.body);
    res.status(201).json(event);
  });

  static getOne = asyncHandler(async (req: Request, res: Response) => {
    const event = await EventService.getEvent(req.params.id as string);
    res.json(event);
  });

  static update = asyncHandler(async (req: AuthRequest, res: Response) => {
    const event = await EventService.updateEvent(req.token!, req.params.id as string, req.user!.id, req.body);
    res.json(event);
  });

  static delete = asyncHandler(async (req: AuthRequest, res: Response) => {
    await EventService.deleteEvent(req.token!, req.params.id as string, req.user!.id);
    res.json({ message: 'Event deleted successfully' });
  });

  static getCurrentMonth = asyncHandler(async (req: Request, res: Response) => {
    const events = await EventService.getCurrentMonthEvents();
    res.json(events);
  });

  static getPopular = asyncHandler(async (req: Request, res: Response) => {
    const events = await EventService.getPopularEvents();
    res.json(events);
  });

  static getMyEvents = asyncHandler(async (req: AuthRequest, res: Response) => {
    const userId = req.user!.id;
    const events = await EventService.getMyEvents(userId);
    res.json(events);
  });

  static getSavedEvents = asyncHandler(async (req: AuthRequest, res: Response) => {
    const userId = req.user!.id;
    const events = await EventService.getSavedEvents(userId);
    res.json(events);
  });

  static save = asyncHandler(async (req: AuthRequest, res: Response) => {
    const userId = req.user!.id;
    const eventId = req.params.id as string;
    const result = await EventService.saveEvent(userId, eventId);
    res.status(201).json(result);
  });

  static unsave = asyncHandler(async (req: AuthRequest, res: Response) => {
    const userId = req.user!.id;
    const eventId = req.params.id as string;
    const result = await EventService.unsaveEvent(userId, eventId);
    res.json(result);
  });
}
