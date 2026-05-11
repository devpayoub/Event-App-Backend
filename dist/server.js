import express from 'express';
import cors from 'cors';
import cookieParser from 'cookie-parser';
import dotenv from 'dotenv';
import { errorHandler } from './middleware/error.middleware.js';
import { loggerMiddleware } from './middleware/logger.middleware.js';
dotenv.config();
const app = express();
app.use(loggerMiddleware);
const PORT = process.env.PORT || 3000;
app.use(cors({
    origin: true,
    methods: 'GET,HEAD,PUT,PATCH,POST,DELETE',
    allowedHeaders: 'Content-Type,Authorization',
    credentials: true
}));
app.use(cookieParser());
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));
import apiRouter from './routes/index.js';
app.use('/api/v1', apiRouter);
// Health Check
app.get('/api/health', (req, res) => {
    res.json({ status: 'ok', message: 'Event API is running', timestamp: new Date().toISOString() });
});
// Error handling middleware
app.use(errorHandler);
if (process.env.NODE_ENV !== 'test') {
    app.listen(PORT, () => {
        console.log(`🚀 Event App Backend running on port ${PORT}`);
    });
}
export default app;
//# sourceMappingURL=server.js.map