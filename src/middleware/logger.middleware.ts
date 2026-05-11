import type { Request, Response, NextFunction } from 'express';

export const loggerMiddleware = (req: Request, res: Response, next: NextFunction) => {
  const start = Date.now();
  
  // Log request start
  console.log(`[${new Date().toISOString()}] ${req.method} ${req.originalUrl} - Starting...`);

  // Log response completion
  res.on('finish', () => {
    const duration = Date.now() - start;
    const status = res.statusCode;
    const logMethod = status >= 400 ? console.error : console.log;
    
    logMethod(`[${new Date().toISOString()}] ${req.method} ${req.originalUrl} - ${status} (${duration}ms)`);
  });

  next();
};
