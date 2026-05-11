import { Router } from 'express';
import { SearchController } from './search.controller.js';
const router = Router();
router.get('/events', SearchController.searchEvents);
export default router;
//# sourceMappingURL=search.routes.js.map