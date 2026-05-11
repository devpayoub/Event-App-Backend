import { Router } from 'express';
import { ScheduleController } from './schedule.controller.js';
const router = Router();
router.get('/', ScheduleController.getEventsByDate);
export default router;
//# sourceMappingURL=schedule.routes.js.map