var _a;
import { EventService } from './events.service.js';
import { asyncHandler } from '../../middleware/error.middleware.js';
export class EventController {
}
_a = EventController;
EventController.create = asyncHandler(async (req, res) => {
    const userId = req.user.id;
    const event = await EventService.createEvent(req.token, userId, req.body);
    res.status(201).json(event);
});
EventController.getOne = asyncHandler(async (req, res) => {
    const event = await EventService.getEvent(req.params.id);
    res.json(event);
});
EventController.update = asyncHandler(async (req, res) => {
    const event = await EventService.updateEvent(req.token, req.params.id, req.user.id, req.body);
    res.json(event);
});
EventController.delete = asyncHandler(async (req, res) => {
    await EventService.deleteEvent(req.token, req.params.id, req.user.id);
    res.json({ message: 'Event deleted successfully' });
});
EventController.getCurrentMonth = asyncHandler(async (req, res) => {
    const events = await EventService.getCurrentMonthEvents();
    res.json(events);
});
EventController.getPopular = asyncHandler(async (req, res) => {
    const events = await EventService.getPopularEvents();
    res.json(events);
});
EventController.getMyEvents = asyncHandler(async (req, res) => {
    const userId = req.user.id;
    const events = await EventService.getMyEvents(userId);
    res.json(events);
});
EventController.getSavedEvents = asyncHandler(async (req, res) => {
    const userId = req.user.id;
    const events = await EventService.getSavedEvents(userId);
    res.json(events);
});
EventController.save = asyncHandler(async (req, res) => {
    const userId = req.user.id;
    const eventId = req.params.id;
    const result = await EventService.saveEvent(userId, eventId);
    res.status(201).json(result);
});
EventController.unsave = asyncHandler(async (req, res) => {
    const userId = req.user.id;
    const eventId = req.params.id;
    const result = await EventService.unsaveEvent(userId, eventId);
    res.json(result);
});
//# sourceMappingURL=events.controller.js.map