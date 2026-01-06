import { Request, Response, NextFunction } from 'express';
import { logger } from '../server';

export const errorHandler = (err: any, req: Request, res: Response, next: NextFunction) => {
  // Log the error
  logger.error('Unhandled error', {
    error: err.message,
    stack: err.stack,
    url: req.url,
    method: req.method,
    ip: req.ip,
    userAgent: req.get('User-Agent'),
    timestamp: new Date().toISOString()
  });

  // Determine status code
  const statusCode = err.status || err.statusCode || 500;

  // Prepare error response
  const errorResponse = {
    error: {
      message: process.env.NODE_ENV === 'production' 
        ? 'Internal server error' 
        : err.message || 'An error occurred',
      status: statusCode,
      timestamp: new Date().toISOString(),
      path: req.url,
    }
  };

  // Add correlation ID to response
  res.setHeader('X-Correlation-ID', req.headers['x-correlation-id'] || Date.now().toString());

  // Send error response
  res.status(statusCode).json(errorResponse);
};