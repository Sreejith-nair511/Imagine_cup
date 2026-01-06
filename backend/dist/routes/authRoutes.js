"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.authRoutes = void 0;
const express_1 = require("express");
const auth_1 = require("../middleware/auth");
const server_1 = require("../server");
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
const config_1 = require("../config/config");
const router = (0, express_1.Router)();
router.post('/login', async (req, res) => {
    try {
        const { email, password } = req.body;
        if (!email || !password) {
            return res.status(400).json({ error: 'Email and password are required' });
        }
        const user = {
            id: 'user-123',
            email: email,
            role: 'analyst',
            tenantId: 'tenant-123'
        };
        const token = jsonwebtoken_1.default.sign({
            id: user.id,
            email: user.email,
            role: user.role,
            tenantId: user.tenantId
        }, config_1.config.jwtSecret || 'fallback_jwt_secret_for_development', { expiresIn: '24h' });
        server_1.logger.info('User authenticated', { userId: user.id, email: user.email });
        return res.json({
            token,
            user: {
                id: user.id,
                email: user.email,
                role: user.role
            }
        });
    }
    catch (error) {
        server_1.logger.error('Login error', { error });
        return res.status(500).json({ error: 'Internal server error' });
    }
});
router.get('/validate', auth_1.authenticateToken, (req, res) => {
    try {
        if (!req.user) {
            return res.status(401).json({ error: 'User not authenticated' });
        }
        return res.json({
            valid: true,
            user: {
                id: req.user.id,
                email: req.user.email,
                role: req.user.role
            }
        });
    }
    catch (error) {
        server_1.logger.error('Token validation error', { error });
        return res.status(500).json({ error: 'Internal server error' });
    }
});
router.get('/profile', auth_1.authenticateToken, (req, res) => {
    try {
        if (!req.user) {
            return res.status(401).json({ error: 'User not authenticated' });
        }
        return res.json({
            id: req.user.id,
            email: req.user.email,
            role: req.user.role,
            tenantId: req.user.tenantId
        });
    }
    catch (error) {
        server_1.logger.error('Get profile error', { error });
        return res.status(500).json({ error: 'Internal server error' });
    }
});
exports.authRoutes = router;
//# sourceMappingURL=authRoutes.js.map