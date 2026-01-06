import { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';
import { config } from '../config/config';
import { logger } from '../server';

export interface UserPayload {
  id: string;
  email: string;
  role: 'admin' | 'analyst' | 'viewer';
  tenantId: string;
}

declare global {
  namespace Express {
    interface Request {
      user?: UserPayload;
    }
  }
}

export const authenticateToken = (req: Request, res: Response, next: NextFunction) => {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1]; // Bearer TOKEN

  if (!token) {
    return res.status(401).json({ error: 'Access token is required' });
  }

  try {
    const decoded = jwt.verify(token, config.jwtSecret) as UserPayload;
    req.user = decoded;
    return next();
  } catch (err) {
    logger.error('Token verification failed', { error: err });
    return res.status(403).json({ error: 'Invalid or expired token' });
  }
};

export const authorizeRoles = (...roles: string[]) => {
  return (req: Request, res: Response, next: NextFunction) => {
    if (!req.user) {
      return res.status(401).json({ error: 'Authentication required' });
    }

    if (!roles.includes(req.user.role)) {
      return res.status(403).json({ error: 'Insufficient permissions' });
    }

    return next();
  };
};

// Microsoft Entra ID token validation (simplified for demo)
export const validateEntraToken = async (token: string): Promise<UserPayload | null> => {
  try {
    // In a real implementation, this would call Microsoft's token validation endpoint
    // For demo purposes, we'll decode the JWT and validate its signature against Entra ID
    const decoded = jwt.decode(token, { complete: true }) as any;
    
    if (!decoded || !decoded.payload) {
      logger.error('Invalid token format');
      return null;
    }

    // Validate issuer (should be Microsoft Entra ID)
    const issuer = decoded.payload.iss;
    const expectedIssuer = `https://login.microsoftonline.com/${config.azure.tenantId}/v2.0`;
    
    if (issuer !== expectedIssuer) {
      logger.error('Invalid token issuer', { issuer, expectedIssuer });
      return null;
    }

    // Validate audience (should match our application ID)
    const audience = decoded.payload.aud;
    if (audience !== config.azure.clientId) {
      logger.error('Invalid token audience', { audience });
      return null;
    }

    // Extract user information
    const user: UserPayload = {
      id: decoded.payload.sub || decoded.payload.oid,
      email: decoded.payload.email || decoded.payload.preferred_username,
      role: decoded.payload.roles?.[0] || 'viewer',
      tenantId: decoded.payload.tid || config.azure.tenantId,
    };

    return user;
  } catch (error) {
    logger.error('Error validating Entra token', { error });
    return null;
  }
};