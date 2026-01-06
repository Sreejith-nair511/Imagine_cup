"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.userRoutes = void 0;
const express_1 = require("express");
const auth_1 = require("../middleware/auth");
const BehaviorModelingService_1 = require("../services/BehaviorModelingService");
const server_1 = require("../server");
const router = (0, express_1.Router)();
const behaviorService = new BehaviorModelingService_1.BehaviorModelingService();
router.get('/:id/risk-profile', auth_1.authenticateToken, async (req, res) => {
    try {
        const userId = req.params.id;
        if (!userId) {
            return res.status(400).json({ error: 'User ID is required' });
        }
        const profile = await behaviorService.getRiskProfile(userId);
        if (!profile) {
            return res.status(404).json({ error: 'User profile not found' });
        }
        return res.json(profile);
    }
    catch (error) {
        server_1.logger.error('Error getting user risk profile', { error, userId: req.params.id });
        return res.status(500).json({ error: 'Internal server error' });
    }
});
router.get('/:id/risk-trend', auth_1.authenticateToken, async (req, res) => {
    try {
        const userId = req.params.id;
        const days = parseInt(req.query.days) || 7;
        if (!userId) {
            return res.status(400).json({ error: 'User ID is required' });
        }
        const trend = await behaviorService.getRiskTrend(userId, days);
        return res.json({
            userId,
            days,
            trend
        });
    }
    catch (error) {
        server_1.logger.error('Error getting user risk trend', { error, userId: req.params.id });
        return res.status(500).json({ error: 'Internal server error' });
    }
});
router.put('/:id/baseline', auth_1.authenticateToken, (0, auth_1.authorizeRoles)('admin', 'analyst'), async (req, res) => {
    try {
        const userId = req.params.id;
        const baseline = req.body.baseline;
        if (!userId) {
            return res.status(400).json({ error: 'User ID is required' });
        }
        const success = await behaviorService.updateBehaviorBaseline(userId, baseline);
        if (!success) {
            return res.status(404).json({ error: 'User profile not found' });
        }
        return res.json({
            success: true,
            message: 'User baseline updated successfully'
        });
    }
    catch (error) {
        server_1.logger.error('Error updating user baseline', { error, userId: req.params.id });
        return res.status(500).json({ error: 'Internal server error' });
    }
});
router.get('/', auth_1.authenticateToken, (0, auth_1.authorizeRoles)('admin'), async (req, res) => {
    try {
        const users = [
            { id: 'user-1', email: 'john.doe@company.com', role: 'analyst', riskScore: 15 },
            { id: 'user-2', email: 'sarah.chen@company.com', role: 'analyst', riskScore: 85 },
            { id: 'user-3', email: 'michael.torres@company.com', role: 'viewer', riskScore: 23 }
        ];
        return res.json(users);
    }
    catch (error) {
        server_1.logger.error('Error getting users', { error });
        return res.status(500).json({ error: 'Internal server error' });
    }
});
exports.userRoutes = router;
//# sourceMappingURL=userRoutes.js.map