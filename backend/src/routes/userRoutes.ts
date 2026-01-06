import { Router, Request, Response } from 'express';
import { authenticateToken, authorizeRoles } from '../middleware/auth';
import { BehaviorModelingService } from '../services/BehaviorModelingService';
import { logger } from '../server';

const router = Router();
const behaviorService = new BehaviorModelingService();

// Get user risk profile
router.get('/:id/risk-profile', authenticateToken, async (req: Request, res: Response) => {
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
  } catch (error) {
    logger.error('Error getting user risk profile', { error, userId: req.params.id });
    return res.status(500).json({ error: 'Internal server error' });
  }
});

// Get user risk trend
router.get('/:id/risk-trend', authenticateToken, async (req: Request, res: Response) => {
  try {
    const userId = req.params.id;
    const days = parseInt(req.query.days as string) || 7;
    
    if (!userId) {
      return res.status(400).json({ error: 'User ID is required' });
    }

    const trend = await behaviorService.getRiskTrend(userId, days);
    
    return res.json({
      userId,
      days,
      trend
    });
  } catch (error) {
    logger.error('Error getting user risk trend', { error, userId: req.params.id });
    return res.status(500).json({ error: 'Internal server error' });
  }
});

// Update user behavior baseline
router.put('/:id/baseline', authenticateToken, authorizeRoles('admin', 'analyst'), async (req: Request, res: Response) => {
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
  } catch (error) {
    logger.error('Error updating user baseline', { error, userId: req.params.id });
    return res.status(500).json({ error: 'Internal server error' });
  }
});

// Get all users (admin only)
router.get('/', authenticateToken, authorizeRoles('admin'), async (req: Request, res: Response) => {
  try {
    // In a real implementation, this would fetch users from a database
    // For demo, we'll return a mock list
    const users = [
      { id: 'user-1', email: 'john.doe@company.com', role: 'analyst', riskScore: 15 },
      { id: 'user-2', email: 'sarah.chen@company.com', role: 'analyst', riskScore: 85 },
      { id: 'user-3', email: 'michael.torres@company.com', role: 'viewer', riskScore: 23 }
    ];

    return res.json(users);
  } catch (error) {
    logger.error('Error getting users', { error });
    return res.status(500).json({ error: 'Internal server error' });
  }
});

export const userRoutes = router;