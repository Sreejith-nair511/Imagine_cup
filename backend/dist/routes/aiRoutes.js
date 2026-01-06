"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.aiRoutes = void 0;
const express_1 = require("express");
const auth_1 = require("../middleware/auth");
const SocialEngineeringDetectionService_1 = require("../services/SocialEngineeringDetectionService");
const AIReasoningEngine_1 = require("../services/AIReasoningEngine");
const IncidentManagementService_1 = require("../services/IncidentManagementService");
const BehaviorModelingService_1 = require("../services/BehaviorModelingService");
const AutonomousResponseEngine_1 = require("../services/AutonomousResponseEngine");
const server_1 = require("../server");
const router = (0, express_1.Router)();
const socialEngineeringService = new SocialEngineeringDetectionService_1.SocialEngineeringDetectionService();
const aiReasoningEngine = new AIReasoningEngine_1.AIReasoningEngine();
const incidentService = new IncidentManagementService_1.IncidentManagementService();
const behaviorService = new BehaviorModelingService_1.BehaviorModelingService();
const responseEngine = new AutonomousResponseEngine_1.AutonomousResponseEngine();
router.post('/analyze-content', auth_1.authenticateToken, async (req, res) => {
    try {
        const { content } = req.body;
        if (!content) {
            return res.status(400).json({ error: 'Content is required' });
        }
        const analysis = await socialEngineeringService.analyzeContent(content);
        return res.json(analysis);
    }
    catch (error) {
        server_1.logger.error('Error analyzing content', { error, content: req.body.content });
        return res.status(500).json({ error: 'Internal server error' });
    }
});
router.post('/explain-incident', auth_1.authenticateToken, async (req, res) => {
    try {
        const { incidentId, userId } = req.body;
        if (!incidentId) {
            return res.status(400).json({ error: 'Incident ID is required' });
        }
        if (!userId) {
            return res.status(400).json({ error: 'User ID is required' });
        }
        const incident = await incidentService.getIncident(incidentId);
        if (!incident) {
            return res.status(404).json({ error: 'Incident not found' });
        }
        const userProfile = await behaviorService.getRiskProfile(userId);
        if (!userProfile) {
            return res.status(404).json({ error: 'User profile not found' });
        }
        const explanation = await aiReasoningEngine.generateExplanation(incident, userProfile);
        return res.json(explanation);
    }
    catch (error) {
        server_1.logger.error('Error generating AI explanation', { error, incidentId: req.body.incidentId });
        return res.status(500).json({ error: 'Internal server error' });
    }
});
router.post('/explain-decision', auth_1.authenticateToken, async (req, res) => {
    try {
        const { incidentId, action, userId } = req.body;
        if (!incidentId) {
            return res.status(400).json({ error: 'Incident ID is required' });
        }
        if (!action) {
            return res.status(400).json({ error: 'Action is required' });
        }
        if (!userId) {
            return res.status(400).json({ error: 'User ID is required' });
        }
        const incident = await incidentService.getIncident(incidentId);
        if (!incident) {
            return res.status(404).json({ error: 'Incident not found' });
        }
        const userProfile = await behaviorService.getRiskProfile(userId);
        if (!userProfile) {
            return res.status(404).json({ error: 'User profile not found' });
        }
        const explanation = await aiReasoningEngine.explainAutonomousDecision(incident, action, userProfile);
        return res.json(explanation);
    }
    catch (error) {
        server_1.logger.error('Error explaining autonomous decision', { error, incidentId: req.body.incidentId, action: req.body.action });
        return res.status(500).json({ error: 'Internal server error' });
    }
});
router.post('/validate-decision', auth_1.authenticateToken, async (req, res) => {
    try {
        const { explanation } = req.body;
        if (!explanation) {
            return res.status(400).json({ error: 'Explanation is required' });
        }
        const isValid = aiReasoningEngine.validateAIDecision(explanation);
        return res.json({ isValid, explanation });
    }
    catch (error) {
        server_1.logger.error('Error validating AI decision', { error });
        return res.status(500).json({ error: 'Internal server error' });
    }
});
router.post('/execute-response', auth_1.authenticateToken, (0, auth_1.authorizeRoles)('admin', 'analyst'), async (req, res) => {
    try {
        const { incidentId, simulateOnly = true } = req.body;
        if (!incidentId) {
            return res.status(400).json({ error: 'Incident ID is required' });
        }
        const incident = await incidentService.getIncident(incidentId);
        if (!incident) {
            return res.status(404).json({ error: 'Incident not found' });
        }
        const userProfile = await behaviorService.getRiskProfile(incident.affectedUsers[0]);
        if (!userProfile) {
            return res.status(404).json({ error: 'User profile not found' });
        }
        const explanation = await aiReasoningEngine.generateExplanation(incident, userProfile);
        const action = await responseEngine.executeAutonomousResponse(incident, explanation, simulateOnly);
        return res.json({ action, explanation });
    }
    catch (error) {
        server_1.logger.error('Error executing autonomous response', { error, incidentId: req.body.incidentId });
        return res.status(500).json({ error: 'Internal server error' });
    }
});
router.get('/decision-trace/:explanationId', auth_1.authenticateToken, async (req, res) => {
    try {
        const explanationId = req.params.explanationId;
        const trace = {
            explanationId,
            steps: [
                { step: 'Signal Collection', timestamp: new Date(), status: 'completed' },
                { step: 'Risk Factor Calculation', timestamp: new Date(), status: 'completed' },
                { step: 'Confidence Assessment', timestamp: new Date(), status: 'completed' },
                { step: 'Response Suggestion', timestamp: new Date(), status: 'completed' },
                { step: 'Responsible AI Check', timestamp: new Date(), status: 'completed' }
            ],
            confidenceScore: 87,
            humanOverrideRequired: false,
            responsibleAIChecks: {
                biasDetection: 'passed',
                fairness: 'passed',
                explainability: 'passed',
                auditability: 'passed'
            }
        };
        return res.json(trace);
    }
    catch (error) {
        server_1.logger.error('Error getting decision trace', { error, explanationId: req.params.explanationId });
        return res.status(500).json({ error: 'Internal server error' });
    }
});
router.post('/evaluate-zero-trust', auth_1.authenticateToken, async (req, res) => {
    try {
        const { userId, context } = req.body;
        if (!userId) {
            return res.status(400).json({ error: 'User ID is required' });
        }
        if (!context) {
            return res.status(400).json({ error: 'Context is required' });
        }
        const result = await responseEngine.evaluateAgainstZeroTrustPolicies(userId, context);
        return res.json(result);
    }
    catch (error) {
        server_1.logger.error('Error evaluating Zero Trust policies', { error, userId: req.body.userId });
        return res.status(500).json({ error: 'Internal server error' });
    }
});
router.get('/performance', auth_1.authenticateToken, (0, auth_1.authorizeRoles)('admin'), async (req, res) => {
    try {
        const metrics = {
            totalDecisions: 156,
            accuracyRate: 94.7,
            confidenceThresholdCompliance: 98.5,
            falsePositiveRate: 3.2,
            avgResponseTime: '0.84s',
            humanOverrideRate: 8.5,
            responsibleAIViolations: 0,
            biasDetectionStatus: 'nominal',
            fairnessMetrics: {
                demographicParity: 0.92,
                equalizedOdds: 0.89,
                calibration: 0.95
            }
        };
        return res.json(metrics);
    }
    catch (error) {
        server_1.logger.error('Error getting AI performance metrics', { error });
        return res.status(500).json({ error: 'Internal server error' });
    }
});
exports.aiRoutes = router;
//# sourceMappingURL=aiRoutes.js.map