export const errorHandler = (err, req, res, next) => {
    let status = err.status || 500;
    let message = err.message || 'Internal Server Error';
    // Map Supabase/PostgreSQL error codes to HTTP status codes
    if (err.code) {
        switch (err.code) {
            case 'PGRST116': // single() returned no rows
                status = 404;
                message = 'Resource not found';
                break;
            case '23503': // foreign_key_violation
                status = 400;
                message = 'Invalid reference: One or more related resources do not exist';
                break;
            case '23505': // unique_violation
                status = 409;
                message = 'Resource already exists';
                break;
            case '42501': // insufficient_privilege (RLS)
                status = 403;
                message = 'You do not have permission to perform this action';
                break;
            case '22P02': // invalid_text_representation (invalid UUID format)
                status = 400;
                message = 'Invalid ID format';
                break;
        }
    }
    console.error('--- ERROR REPORT ---');
    console.error(`Timestamp: ${new Date().toISOString()}`);
    console.error(`Method: ${req.method}`);
    console.error(`Path: ${req.path}`);
    console.error(`Status: ${status}`);
    console.error(`Code: ${err.code || 'N/A'}`);
    console.error(`Message: ${message}`);
    if (req.body && Object.keys(req.body).length > 0) {
        console.error('Body:', JSON.stringify(req.body, null, 2));
    }
    if (req.user) {
        console.error('User ID:', req.user.id);
    }
    console.error('Stack Trace:', err.stack);
    console.error('--------------------');
    res.status(status).json({
        error: message,
        status,
        code: err.code
    });
};
export const asyncHandler = (fn) => (req, res, next) => {
    Promise.resolve(fn(req, res, next)).catch(next);
};
//# sourceMappingURL=error.middleware.js.map