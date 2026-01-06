import { Router, Request, Response } from 'express';
import { authenticateToken, authorizeRoles } from '../middleware/auth';
import { logger } from '../server';
import jwt from 'jsonwebtoken';
import { config } from '../config/config';

const router = Router();

// Login endpoint
router.post('/login', async (req: Request, res: Response) => {
  try {
    // In a real implementation, this would validate credentials against Entra ID
    // For demo, we'll simulate the login process
    
    const { email, password } = req.body;
    
    if (!email || !password) {
      return res.status(400).json({ error: 'Email and password are required' });
    }

    // Simulate authentication
    // In real implementation, call Microsoft Entra ID to authenticate
    const user = {
      id: 'user-123',
      email: email,
      role: 'analyst', // Could be 'admin', 'analyst', or 'viewer'
      tenantId: 'tenant-123'
    };

    // Generate JWT token with user info using string format
    const token = jwt.sign(
      { 
        id: user.id, 
        email: user.email, 
        role: user.role as 'admin' | 'analyst' | 'viewer', 
        tenantId: user.tenantId 
      },
      config.jwtSecret || 'fallback_jwt_secret_for_development',
      { expiresIn: '24h' }
    );

    logger.info('User authenticated', { userId: user.id, email: user.email });

    return res.json({
      token,
      user: {
        id: user.id,
        email: user.email,
        role: user.role
      }
    });
  } catch (error) {
    logger.error('Login error', { error });
    return res.status(500).json({ error: 'Internal server error' });
  }
});

// Token validation endpoint
router.get('/validate', authenticateToken, (req: Request, res: Response) => {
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
  } catch (error) {
    logger.error('Token validation error', { error });
    return res.status(500).json({ error: 'Internal server error' });
  }
});

// User profile endpoint
router.get('/profile', authenticateToken, (req: Request, res: Response) => {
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
  } catch (error) {
    logger.error('Get profile error', { error });
    return res.status(500).json({ error: 'Internal server error' });
  }
});

export const authRoutes = router;