import { Router, Request, Response } from 'express';
import { authenticateToken, authorizeRoles } from '../middleware/auth';
import { SocialEngineeringDetectionService } from '../services/SocialEngineeringDetectionService';
import { AIReasoningEngine } from '../services/AIReasoningEngine';
import { IncidentManagementService } from '../services/IncidentManagementService';
import { BehaviorModelingService } from '../services/BehaviorModelingService';
import { AutonomousResponseEngine } from '../services/AutonomousResponseEngine';
import { logger } from '../server';

const router = Router();
const socialEngineeringService = new SocialEngineeringDetectionService();
const aiReasoningEngine = new AIReasoningEngine();
const incidentService = new IncidentManagementService();
const behaviorService = new BehaviorModelingService();
const responseEngine = new AutonomousResponseEngine();

// Analyze content for social engineering
router.post('/analyze-content', authenticateToken, async (req: Request, res: Response) => {
  try {
    const { content } = req.body;
    
    if (!content) {
      return res.status(400).json({ error: 'Content is required' });
    }

    const analysis = await socialEngineeringService.analyzeContent(content);
    return res.json(analysis);
  } catch (error) {
    logger.error('Error analyzing content', { error, content: req.body.content });
    return res.status(500).json({ error: 'Internal server error' });
  }
});

// Generate AI explanation for an incident
router.post('/explain-incident', authenticateToken, async (req: Request, res: Response) => {
  try {
    const { incidentId, userId } = req.body;
    
    if (!incidentId) {
      return res.status(400).json({ error: 'Incident ID is required' });
    }
    
    if (!userId) {
      return res.status(400).json({ error: 'User ID is required' });
    }

    // Get the incident
    const incident = await incidentService.getIncident(incidentId);
    if (!incident) {
      return res.status(404).json({ error: 'Incident not found' });
    }

    // Get user behavior profile
    const userProfile = await behaviorService.getRiskProfile(userId);
    if (!userProfile) {
      return res.status(404).json({ error: 'User profile not found' });
    }

    // Generate AI explanation
    const explanation = await aiReasoningEngine.generateExplanation(incident, userProfile);
    return res.json(explanation);
  } catch (error) {
    logger.error('Error generating AI explanation', { error, incidentId: req.body.incidentId });
    return res.status(500).json({ error: 'Internal server error' });
  }
});

// Explain autonomous decision
router.post('/explain-decision', authenticateToken, async (req: Request, res: Response) => {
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

    // Get the incident
    const incident = await incidentService.getIncident(incidentId);
    if (!incident) {
      return res.status(404).json({ error: 'Incident not found' });
    }

    // Get user behavior profile
    const userProfile = await behaviorService.getRiskProfile(userId);
    if (!userProfile) {
      return res.status(404).json({ error: 'User profile not found' });
    }

    // Generate explanation for autonomous decision
    const explanation = await aiReasoningEngine.explainAutonomousDecision(incident, action, userProfile);
    return res.json(explanation);
  } catch (error) {
    logger.error('Error explaining autonomous decision', { error, incidentId: req.body.incidentId, action: req.body.action });
    return res.status(500).json({ error: 'Internal server error' });
  }
});

// Validate AI decision
router.post('/validate-decision', authenticateToken, async (req: Request, res: Response) => {
  try {
    const { explanation } = req.body;
    
    if (!explanation) {
      return res.status(400).json({ error: 'Explanation is required' });
    }

    // Validate the AI decision against responsible AI principles
    const isValid = aiReasoningEngine.validateAIDecision(explanation);
    return res.json({ isValid, explanation });
  } catch (error) {
    logger.error('Error validating AI decision', { error });
    return res.status(500).json({ error: 'Internal server error' });
  }
});

// Execute autonomous response
router.post('/execute-response', authenticateToken, authorizeRoles('admin', 'analyst'), async (req: Request, res: Response) => {
  try {
    const { incidentId, simulateOnly = true } = req.body;
    
    if (!incidentId) {
      return res.status(400).json({ error: 'Incident ID is required' });
    }

    // Get the incident
    const incident = await incidentService.getIncident(incidentId);
    if (!incident) {
      return res.status(404).json({ error: 'Incident not found' });
    }

    // Get user behavior profile
    const userProfile = await behaviorService.getRiskProfile(incident.affectedUsers[0]);
    if (!userProfile) {
      return res.status(404).json({ error: 'User profile not found' });
    }

    // Generate explanation first
    const explanation = await aiReasoningEngine.generateExplanation(incident, userProfile);

    // Execute autonomous response
    const action = await responseEngine.executeAutonomousResponse(incident, explanation, simulateOnly);
    return res.json({ action, explanation });
  } catch (error) {
    logger.error('Error executing autonomous response', { error, incidentId: req.body.incidentId });
    return res.status(500).json({ error: 'Internal server error' });
  }
});

// Get AI decision trace
router.get('/decision-trace/:explanationId', authenticateToken, async (req: Request, res: Response) => {
  try {
    const explanationId = req.params.explanationId;
    
    // In a real implementation, this would fetch the decision trace from storage
    // For demo, we'll return a mock trace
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
  } catch (error) {
    logger.error('Error getting decision trace', { error, explanationId: req.params.explanationId });
    return res.status(500).json({ error: 'Internal server error' });
  }
});

// Evaluate against Zero Trust policies
router.post('/evaluate-zero-trust', authenticateToken, async (req: Request, res: Response) => {
  try {
    const { userId, context } = req.body;
    
    if (!userId) {
      return res.status(400).json({ error: 'User ID is required' });
    }
    
    if (!context) {
      return res.status(400).json({ error: 'Context is required' });
    }

    // Evaluate the request against Zero Trust policies
    const result = await responseEngine.evaluateAgainstZeroTrustPolicies(userId, context);
    return res.json(result);
  } catch (error) {
    logger.error('Error evaluating Zero Trust policies', { error, userId: req.body.userId });
    return res.status(500).json({ error: 'Internal server error' });
  }
});

// Get AI model performance metrics
router.get('/performance', authenticateToken, authorizeRoles('admin'), async (req: Request, res: Response) => {
  try {
    // In a real implementation, this would fetch AI model performance metrics
    // For demo, we'll return mock metrics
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
  } catch (error) {
    logger.error('Error getting AI performance metrics', { error });
    return res.status(500).json({ error: 'Internal server error' });
  }
});

export const aiRoutes = router;