// Main routes index file
import { Router } from 'express';
import { authRoutes } from './authRoutes';
import { userRoutes } from './userRoutes';
import { incidentRoutes } from './incidentRoutes';
import { aiRoutes } from './aiRoutes';
import { reportRoutes } from './reportRoutes';

export const apiRoutes = Router();

apiRoutes.use('/auth', authRoutes);
apiRoutes.use('/users', userRoutes);
apiRoutes.use('/incidents', incidentRoutes);
apiRoutes.use('/ai', aiRoutes);
apiRoutes.use('/reports', reportRoutes);

export default apiRoutes;