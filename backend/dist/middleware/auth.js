"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.validateEntraToken = exports.authorizeRoles = exports.authenticateToken = void 0;
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
const config_1 = require("../config/config");
const server_1 = require("../server");
const authenticateToken = (req, res, next) => {
    const authHeader = req.headers['authorization'];
    const token = authHeader && authHeader.split(' ')[1];
    if (!token) {
        return res.status(401).json({ error: 'Access token is required' });
    }
    try {
        const decoded = jsonwebtoken_1.default.verify(token, config_1.config.jwtSecret);
        req.user = decoded;
        return next();
    }
    catch (err) {
        server_1.logger.error('Token verification failed', { error: err });
        return res.status(403).json({ error: 'Invalid or expired token' });
    }
};
exports.authenticateToken = authenticateToken;
const authorizeRoles = (...roles) => {
    return (req, res, next) => {
        if (!req.user) {
            return res.status(401).json({ error: 'Authentication required' });
        }
        if (!roles.includes(req.user.role)) {
            return res.status(403).json({ error: 'Insufficient permissions' });
        }
        return next();
    };
};
exports.authorizeRoles = authorizeRoles;
const validateEntraToken = async (token) => {
    try {
        const decoded = jsonwebtoken_1.default.decode(token, { complete: true });
        if (!decoded || !decoded.payload) {
            server_1.logger.error('Invalid token format');
            return null;
        }
        const issuer = decoded.payload.iss;
        const expectedIssuer = `https://login.microsoftonline.com/${config_1.config.azure.tenantId}/v2.0`;
        if (issuer !== expectedIssuer) {
            server_1.logger.error('Invalid token issuer', { issuer, expectedIssuer });
            return null;
        }
        const audience = decoded.payload.aud;
        if (audience !== config_1.config.azure.clientId) {
            server_1.logger.error('Invalid token audience', { audience });
            return null;
        }
        const user = {
            id: decoded.payload.sub || decoded.payload.oid,
            email: decoded.payload.email || decoded.payload.preferred_username,
            role: decoded.payload.roles?.[0] || 'viewer',
            tenantId: decoded.payload.tid || config_1.config.azure.tenantId,
        };
        return user;
    }
    catch (error) {
        server_1.logger.error('Error validating Entra token', { error });
        return null;
    }
};
exports.validateEntraToken = validateEntraToken;
//# sourceMappingURL=auth.js.map