var _a;
import { supabase } from '../../config/supabaseClient.js';
import { asyncHandler } from '../../middleware/error.middleware.js';
export class SearchController {
}
_a = SearchController;
SearchController.searchEvents = asyncHandler(async (req, res) => {
    const { q } = req.query;
    if (!q) {
        return res.status(400).json({ error: 'Search query is required' });
    }
    const { data, error } = await supabase
        .from('events')
        .select('*')
        .or(`name.ilike.%${q}%,category.ilike.%${q}%,location.ilike.%${q}%`)
        .order('date', { ascending: true });
    if (error)
        throw error;
    res.json(data);
});
//# sourceMappingURL=search.controller.js.map