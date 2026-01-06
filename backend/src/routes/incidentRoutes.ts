import { Router, Request, Response } from 'express';
import { authenticateToken, authorizeRoles } from '../middleware/auth';
import { IncidentManagementService } from '../services/IncidentManagementService';
import { logger } from '../server';

const router = Router();
const incidentService = new IncidentManagementService();

// Get all incidents
router.get('/', authenticateToken, async (req: Request, res: Response) => {
  try {
    const { status, severity, assignee, tag } = req.query;
    
    const filter: any = {};
    if (status) filter.status = status;
    if (severity) filter.severity = severity;
    if (assignee) filter.assignee = assignee;
    if (tag) filter.tags = [tag as string];
    
    const incidents = await incidentService.getIncidents(filter);
    return res.json(incidents);
  } catch (error) {
    logger.error('Error getting incidents', { error });
    return res.status(500).json({ error: 'Internal server error' });
  }
});

// Get incident by ID
router.get('/:id', authenticateToken, async (req: Request, res: Response) => {
  try {
    const incidentId = req.params.id;
    
    if (!incidentId) {
      return res.status(400).json({ error: 'Incident ID is required' });
    }

    const incident = await incidentService.getIncident(incidentId);
    
    if (!incident) {
      return res.status(404).json({ error: 'Incident not found' });
    }

    return res.json(incident);
  } catch (error) {
    logger.error('Error getting incident', { error, incidentId: req.params.id });
    return res.status(500).json({ error: 'Internal server error' });
  }
});

// Create new incident
router.post('/', authenticateToken, authorizeRoles('admin', 'analyst'), async (req: Request, res: Response) => {
  try {
    const incidentData = req.body;
    
    // Validate required fields
    if (!incidentData.title || !incidentData.description) {
      return res.status(400).json({ error: 'Title and description are required' });
    }

    const incident = await incidentService.createIncident({
      ...incidentData,
      createdBy: req.user?.id || 'system',
      assignee: incidentData.assignee || null
    });
    
    return res.status(201).json(incident);
  } catch (error) {
    logger.error('Error creating incident', { error, incidentData: req.body });
    return res.status(500).json({ error: 'Internal server error' });
  }
});

// Update incident
router.put('/:id', authenticateToken, authorizeRoles('admin', 'analyst'), async (req: Request, res: Response) => {
  try {
    const incidentId = req.params.id;
    const updateData = req.body;
    
    if (!incidentId) {
      return res.status(400).json({ error: 'Incident ID is required' });
    }

    const incident = await incidentService.updateIncident(incidentId, updateData);
    
    if (!incident) {
      return res.status(404).json({ error: 'Incident not found' });
    }

    return res.json(incident);
  } catch (error) {
    logger.error('Error updating incident', { error, incidentId: req.params.id });
    return res.status(500).json({ error: 'Internal server error' });
  }
});

// Update incident status
router.patch('/:id/status', authenticateToken, authorizeRoles('admin', 'analyst'), async (req: Request, res: Response) => {
  try {
    const incidentId = req.params.id;
    const { status, notes } = req.body;
    
    if (!incidentId) {
      return res.status(400).json({ error: 'Incident ID is required' });
    }
    
    if (!status) {
      return res.status(400).json({ error: 'Status is required' });
    }

    const incident = await incidentService.updateIncidentStatus(incidentId, status, req.user?.id || 'system', notes);
    
    if (!incident) {
      return res.status(404).json({ error: 'Incident not found' });
    }

    return res.json(incident);
  } catch (error) {
    logger.error('Error updating incident status', { error, incidentId: req.params.id, status: req.body.status });
    return res.status(500).json({ error: 'Internal server error' });
  }
});

// Assign incident
router.patch('/:id/assign', authenticateToken, authorizeRoles('admin', 'analyst'), async (req: Request, res: Response) => {
  try {
    const incidentId = req.params.id;
    const { assigneeId } = req.body;
    
    if (!incidentId) {
      return res.status(400).json({ error: 'Incident ID is required' });
    }
    
    if (!assigneeId) {
      return res.status(400).json({ error: 'Assignee ID is required' });
    }

    const incident = await incidentService.assignIncident(incidentId, assigneeId, req.user?.id || 'system');
    
    if (!incident) {
      return res.status(404).json({ error: 'Incident not found' });
    }

    return res.json(incident);
  } catch (error) {
    logger.error('Error assigning incident', { error, incidentId: req.params.id, assigneeId: req.body.assigneeId });
    return res.status(500).json({ error: 'Internal server error' });
  }
});

// Add analyst note
router.post('/:id/notes', authenticateToken, authorizeRoles('admin', 'analyst'), async (req: Request, res: Response) => {
  try {
    const incidentId = req.params.id;
    const { note } = req.body;
    
    if (!incidentId) {
      return res.status(400).json({ error: 'Incident ID is required' });
    }
    
    if (!note) {
      return res.status(400).json({ error: 'Note is required' });
    }

    const incident = await incidentService.addAnalystNote(incidentId, note, req.user?.id || 'system');
    
    if (!incident) {
      return res.status(404).json({ error: 'Incident not found' });
    }

    return res.json(incident);
  } catch (error) {
    logger.error('Error adding analyst note', { error, incidentId: req.params.id });
    return res.status(500).json({ error: 'Internal server error' });
  }
});

// Add evidence
router.post('/:id/evidence', authenticateToken, authorizeRoles('admin', 'analyst'), async (req: Request, res: Response) => {
  try {
    const incidentId = req.params.id;
    const { evidence } = req.body;
    
    if (!incidentId) {
      return res.status(400).json({ error: 'Incident ID is required' });
    }
    
    if (!evidence) {
      return res.status(400).json({ error: 'Evidence is required' });
    }

    const incident = await incidentService.addEvidence(incidentId, evidence, req.user?.id || 'system');
    
    if (!incident) {
      return res.status(404).json({ error: 'Incident not found' });
    }

    return res.json(incident);
  } catch (error) {
    logger.error('Error adding evidence', { error, incidentId: req.params.id });
    return res.status(500).json({ error: 'Internal server error' });
  }
});

// Get incident timeline
router.get('/:id/timeline', authenticateToken, async (req: Request, res: Response) => {
  try {
    const incidentId = req.params.id;
    
    if (!incidentId) {
      return res.status(400).json({ error: 'Incident ID is required' });
    }

    const timeline = await incidentService.getIncidentTimeline(incidentId);
    
    return res.json(timeline);
  } catch (error) {
    logger.error('Error getting incident timeline', { error, incidentId: req.params.id });
    return res.status(500).json({ error: 'Internal server error' });
  }
});

// Resolve incident
router.post('/:id/resolve', authenticateToken, authorizeRoles('admin', 'analyst'), async (req: Request, res: Response) => {
  try {
    const incidentId = req.params.id;
    const { resolutionNotes } = req.body;
    
    if (!incidentId) {
      return res.status(400).json({ error: 'Incident ID is required' });
    }
    
    if (!resolutionNotes) {
      return res.status(400).json({ error: 'Resolution notes are required' });
    }

    const incident = await incidentService.resolveIncident(incidentId, resolutionNotes, req.user?.id || 'system');
    
    if (!incident) {
      return res.status(404).json({ error: 'Incident not found' });
    }

    return res.json(incident);
  } catch (error) {
    logger.error('Error resolving incident', { error, incidentId: req.params.id });
    return res.status(500).json({ error: 'Internal server error' });
  }
});

// Simulate response
router.post('/:id/simulate', authenticateToken, authorizeRoles('admin', 'analyst'), async (req: Request, res: Response) => {
  try {
    const incidentId = req.params.id;
    const { action } = req.body;
    
    if (!incidentId) {
      return res.status(400).json({ error: 'Incident ID is required' });
    }
    
    if (!action) {
      return res.status(400).json({ error: 'Action is required' });
    }

    const incident = await incidentService.simulateResponse(incidentId, action, req.user?.id || 'system');
    
    if (!incident) {
      return res.status(404).json({ error: 'Incident not found' });
    }

    return res.json(incident);
  } catch (error) {
    logger.error('Error simulating response', { error, incidentId: req.params.id, action: req.body.action });
    return res.status(500).json({ error: 'Internal server error' });
  }
});

export const incidentRoutes = router;