var _a;
import { supabase } from '../../config/supabaseClient.js';
import { asyncHandler } from '../../middleware/error.middleware.js';
export class ScheduleController {
}
_a = ScheduleController;
ScheduleController.getEventsByDate = asyncHandler(async (req, res) => {
    const { date } = req.query;
    if (!date) {
        return res.status(400).json({ error: 'Date is required (YYYY-MM-DD)' });
    }
    const { data, error } = await supabase
        .from('events_by_day')
        .select('*')
        .eq('date', date);
    if (error)
        throw error;
    res.json(data);
});
//# sourceMappingURL=schedule.controller.js.map