"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.errorHandler = void 0;
const server_1 = require("../server");
const errorHandler = (err, req, res, next) => {
    server_1.logger.error('Unhandled error', {
        error: err.message,
        stack: err.stack,
        url: req.url,
        method: req.method,
        ip: req.ip,
        userAgent: req.get('User-Agent'),
        timestamp: new Date().toISOString()
    });
    const statusCode = err.status || err.statusCode || 500;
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
    res.setHeader('X-Correlation-ID', req.headers['x-correlation-id'] || Date.now().toString());
    res.status(statusCode).json(errorResponse);
};
exports.errorHandler = errorHandler;
//# sourceMappingURL=errorHandler.js.map