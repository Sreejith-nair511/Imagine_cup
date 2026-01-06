"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.IncidentManagementService = void 0;
class IncidentManagementService {
    constructor() {
        this.incidents = new Map();
        this.timelineEvents = [];
        this.mockIncidents = [
            {
                id: 'INC-001',
                title: 'Suspicious Data Exfiltration - Sarah Chen',
                description: 'Multiple large file transfers to unauthorized cloud storage detected. User downloaded 15GB of sensitive customer data and uploaded to personal Dropbox account.',
                severity: 'critical',
                status: 'active',
                assignee: 'analyst-1',
                affectedUsers: ['sarah.chen@company.com'],
                detectedAt: new Date(Date.now() - 86400000),
                resolvedAt: null,
                tags: ['data-loss', 'insider-threat', 'exfiltration'],
                aiConfidence: 95,
                createdBy: 'system',
                createdAt: new Date(Date.now() - 86400000),
                updatedAt: new Date(),
                riskScore: 92,
                explanationId: 'exp-001',
                autonomousActionTaken: 'Restricted Access & Forced MFA Refresh',
                humanOverride: false,
                analystNotes: 'User contacted for verification. Awaiting response.'
            },
            {
                id: 'INC-002',
                title: 'Phishing Campaign Targeting Finance',
                description: 'Coordinated spear-phishing attack detected targeting finance department. 12 employees received emails impersonating CEO requesting wire transfers.',
                severity: 'high',
                status: 'investigating',
                assignee: 'analyst-2',
                affectedUsers: ['michael.torres@company.com', 'jennifer.lopez@company.com', 'david.kim@company.com'],
                detectedAt: new Date(Date.now() - 172800000),
                resolvedAt: null,
                tags: ['phishing', 'social-engineering', 'finance'],
                aiConfidence: 88,
                createdBy: 'system',
                createdAt: new Date(Date.now() - 172800000),
                updatedAt: new Date(),
                riskScore: 88,
                explanationId: 'exp-002',
                autonomousActionTaken: 'Email quarantine and user alerts',
                humanOverride: false,
                analystNotes: 'Phishing emails blocked. Affected users have been notified and security training scheduled.'
            },
            {
                id: 'INC-003',
                title: 'Unauthorized Database Access',
                description: 'Employee accessed production database outside normal working hours without approval.',
                severity: 'medium',
                status: 'resolved',
                assignee: 'analyst-3',
                affectedUsers: ['robert.wilson@company.com'],
                detectedAt: new Date(Date.now() - 259200000),
                resolvedAt: new Date(Date.now() - 86400000),
                tags: ['unauthorized-access', 'database'],
                aiConfidence: 76,
                createdBy: 'system',
                createdAt: new Date(Date.now() - 259200000),
                updatedAt: new Date(Date.now() - 86400000),
                riskScore: 65,
                explanationId: 'exp-003',
                autonomousActionTaken: 'Session termination and access review',
                humanOverride: false,
                analystNotes: 'Valid business need confirmed. Access granted with additional monitoring.'
            }
        ];
        this.initialized = false;
        setImmediate(() => {
            this.ensureInitialized();
        });
    }
    ensureInitialized() {
        if (this.initialized)
            return;
        const { logger } = require('../server');
        logger.info('Incident Management Service initialized');
        this.initializeMockIncidents();
        this.initialized = true;
    }
    initializeMockIncidents() {
        this.mockIncidents.forEach(incident => {
            this.incidents.set(incident.id, incident);
        });
        const { logger } = require('../server');
        logger.info('Mock incidents loaded', { count: this.mockIncidents.length });
    }
    async createIncident(incidentData) {
        this.ensureInitialized();
        try {
            const newIncident = {
                ...incidentData,
                id: `INC-${Date.now()}-${Math.random().toString(36).substr(2, 5).toUpperCase()}`,
                createdAt: new Date(),
                updatedAt: new Date()
            };
            this.incidents.set(newIncident.id, newIncident);
            await this.addTimelineEvent(newIncident.id, 'detected', 'Incident automatically detected by AI system', 'system', {});
            const { logger } = require('../server');
            logger.info('Incident created successfully', { incidentId: newIncident.id });
            return newIncident;
        }
        catch (error) {
            const { logger } = require('../server');
            logger.error('Error creating incident', { error, incidentData });
            throw error;
        }
    }
    async getIncident(incidentId) {
        this.ensureInitialized();
        try {
            const incident = this.incidents.get(incidentId);
            if (!incident) {
                const { logger } = require('../server');
                logger.warn('Incident not found', { incidentId });
                return null;
            }
            const { logger } = require('../server');
            logger.info('Incident retrieved', { incidentId });
            return incident;
        }
        catch (error) {
            const { logger } = require('../server');
            logger.error('Error retrieving incident', { error, incidentId });
            throw error;
        }
    }
    async getIncidents(filter) {
        this.ensureInitialized();
        try {
            let incidentsArray = Array.from(this.incidents.values());
            if (filter) {
                if (filter.status) {
                    incidentsArray = incidentsArray.filter(incident => incident.status === filter.status);
                }
                if (filter.severity) {
                    incidentsArray = incidentsArray.filter(incident => incident.severity === filter.severity);
                }
                if (filter.assignee) {
                    incidentsArray = incidentsArray.filter(incident => incident.assignee === filter.assignee);
                }
                if (filter.dateRange) {
                    incidentsArray = incidentsArray.filter(incident => incident.detectedAt >= filter.dateRange.start &&
                        incident.detectedAt <= filter.dateRange.end);
                }
                if (filter.tags && filter.tags.length > 0) {
                    incidentsArray = incidentsArray.filter(incident => filter.tags.every(tag => incident.tags.includes(tag)));
                }
            }
            incidentsArray.sort((a, b) => b.detectedAt.getTime() - a.detectedAt.getTime());
            const { logger } = require('../server');
            logger.info('Incidents retrieved', { count: incidentsArray.length, filter });
            return incidentsArray;
        }
        catch (error) {
            const { logger } = require('../server');
            logger.error('Error retrieving incidents', { error, filter });
            throw error;
        }
    }
    async updateIncident(incidentId, updateData) {
        this.ensureInitialized();
        try {
            const incident = this.incidents.get(incidentId);
            if (!incident) {
                const { logger } = require('../server');
                logger.warn('Incident not found for update', { incidentId });
                return null;
            }
            const updatedIncident = {
                ...incident,
                ...updateData,
                updatedAt: new Date()
            };
            this.incidents.set(incidentId, updatedIncident);
            const { logger } = require('../server');
            logger.info('Incident updated', { incidentId });
            return updatedIncident;
        }
        catch (error) {
            const { logger } = require('../server');
            logger.error('Error updating incident', { error, incidentId, updateData });
            throw error;
        }
    }
    async updateIncidentStatus(incidentId, status, userId, notes) {
        this.ensureInitialized();
        try {
            const incident = this.incidents.get(incidentId);
            if (!incident) {
                const { logger } = require('../server');
                logger.warn('Incident not found for status update', { incidentId, newStatus: status });
                return null;
            }
            const oldStatus = incident.status;
            const updatedIncident = await this.updateIncident(incidentId, {
                status,
                updatedAt: new Date(),
                analystNotes: notes || incident.analystNotes
            });
            let eventType = 'comment';
            if (status === 'resolved')
                eventType = 'resolved';
            else if (status === 'active')
                eventType = 'escalated';
            else if (status === 'investigating')
                eventType = 'analyzed';
            const description = `Status changed from ${oldStatus} to ${status}`;
            await this.addTimelineEvent(incidentId, eventType, description, userId, { oldStatus, newStatus: status });
            const { logger } = require('../server');
            logger.info('Incident status updated', { incidentId, oldStatus, newStatus: status });
            return updatedIncident;
        }
        catch (error) {
            const { logger } = require('../server');
            logger.error('Error updating incident status', { error, incidentId, newStatus: status });
            throw error;
        }
    }
    async assignIncident(incidentId, assigneeId, userId) {
        this.ensureInitialized();
        try {
            const incident = this.incidents.get(incidentId);
            if (!incident) {
                const { logger } = require('../server');
                logger.warn('Incident not found for assignment', { incidentId, assigneeId });
                return null;
            }
            const updatedIncident = await this.updateIncident(incidentId, {
                assignee: assigneeId,
                updatedAt: new Date()
            });
            await this.addTimelineEvent(incidentId, 'comment', `Incident assigned to ${assigneeId}`, userId, { assignee: assigneeId });
            const { logger } = require('../server');
            logger.info('Incident assigned', { incidentId, assigneeId });
            return updatedIncident;
        }
        catch (error) {
            const { logger } = require('../server');
            logger.error('Error assigning incident', { error, incidentId, assigneeId });
            throw error;
        }
    }
    async addTimelineEvent(incidentId, eventType, description, userId, metadata = {}) {
        this.ensureInitialized();
        try {
            const event = {
                id: `event-${Date.now()}-${Math.random().toString(36).substr(2, 5)}`,
                incidentId,
                timestamp: new Date(),
                eventType,
                description,
                userId,
                metadata
            };
            this.timelineEvents.push(event);
            const { logger } = require('../server');
            logger.info('Timeline event added', { eventId: event.id, incidentId, eventType });
            return event;
        }
        catch (error) {
            const { logger } = require('../server');
            logger.error('Error adding timeline event', { error, incidentId, eventType });
            throw error;
        }
    }
    async getIncidentTimeline(incidentId) {
        this.ensureInitialized();
        try {
            const events = this.timelineEvents
                .filter(event => event.incidentId === incidentId)
                .sort((a, b) => a.timestamp.getTime() - b.timestamp.getTime());
            const { logger } = require('../server');
            logger.info('Incident timeline retrieved', { incidentId, eventCount: events.length });
            return events;
        }
        catch (error) {
            const { logger } = require('../server');
            logger.error('Error retrieving incident timeline', { error, incidentId });
            throw error;
        }
    }
    async addAnalystNote(incidentId, note, userId) {
        this.ensureInitialized();
        try {
            const incident = this.incidents.get(incidentId);
            if (!incident) {
                const { logger } = require('../server');
                logger.warn('Incident not found for note addition', { incidentId });
                return null;
            }
            const updatedNotes = incident.analystNotes ? `${incident.analystNotes}\n${new Date().toISOString()}: ${note}` : note;
            const updatedIncident = await this.updateIncident(incidentId, {
                analystNotes: updatedNotes,
                updatedAt: new Date()
            });
            await this.addTimelineEvent(incidentId, 'comment', note, userId, { type: 'analyst_note' });
            const { logger } = require('../server');
            logger.info('Analyst note added', { incidentId });
            return updatedIncident;
        }
        catch (error) {
            const { logger } = require('../server');
            logger.error('Error adding analyst note', { error, incidentId, note });
            throw error;
        }
    }
    async addEvidence(incidentId, evidence, userId) {
        this.ensureInitialized();
        try {
            const incident = this.incidents.get(incidentId);
            if (!incident) {
                const { logger } = require('../server');
                logger.warn('Incident not found for evidence addition', { incidentId });
                return null;
            }
            const updatedTags = [...incident.tags, `evidence-${Date.now()}`];
            const updatedIncident = await this.updateIncident(incidentId, {
                tags: updatedTags,
                updatedAt: new Date()
            });
            await this.addTimelineEvent(incidentId, 'evidence_added', evidence, userId, { evidence });
            const { logger } = require('../server');
            logger.info('Evidence added to incident', { incidentId });
            return updatedIncident;
        }
        catch (error) {
            const { logger } = require('../server');
            logger.error('Error adding evidence', { error, incidentId, evidence });
            throw error;
        }
    }
    async getIncidentsByUser(userId) {
        this.ensureInitialized();
        try {
            const incidentsArray = Array.from(this.incidents.values());
            const userIncidents = incidentsArray.filter(incident => incident.affectedUsers.includes(userId) || incident.assignee === userId);
            const { logger } = require('../server');
            logger.info('Incidents by user retrieved', { userId, count: userIncidents.length });
            return userIncidents;
        }
        catch (error) {
            const { logger } = require('../server');
            logger.error('Error retrieving incidents by user', { error, userId });
            throw error;
        }
    }
    async getIncidentStats() {
        this.ensureInitialized();
        try {
            const incidentsArray = Array.from(this.incidents.values());
            const stats = {
                total: incidentsArray.length,
                byStatus: {
                    active: 0,
                    investigating: 0,
                    resolved: 0,
                    'false-positive': 0
                },
                bySeverity: {
                    critical: 0,
                    high: 0,
                    medium: 0,
                    low: 0
                },
                critical: 0,
                high: 0,
                medium: 0,
                low: 0
            };
            incidentsArray.forEach(incident => {
                stats.byStatus[incident.status]++;
                stats.bySeverity[incident.severity]++;
                if (incident.severity === 'critical')
                    stats.critical++;
                else if (incident.severity === 'high')
                    stats.high++;
                else if (incident.severity === 'medium')
                    stats.medium++;
                else if (incident.severity === 'low')
                    stats.low++;
            });
            const { logger } = require('../server');
            logger.info('Incident stats retrieved', stats);
            return stats;
        }
        catch (error) {
            const { logger } = require('../server');
            logger.error('Error retrieving incident stats', { error });
            throw error;
        }
    }
    async resolveIncident(incidentId, resolutionNotes, userId) {
        this.ensureInitialized();
        try {
            const incident = this.incidents.get(incidentId);
            if (!incident) {
                const { logger } = require('../server');
                logger.warn('Incident not found for resolution', { incidentId });
                return null;
            }
            const updatedIncident = await this.updateIncident(incidentId, {
                status: 'resolved',
                resolvedAt: new Date(),
                analystNotes: resolutionNotes,
                updatedAt: new Date()
            });
            await this.addTimelineEvent(incidentId, 'resolved', resolutionNotes, userId, { resolution: resolutionNotes });
            const { logger } = require('../server');
            logger.info('Incident resolved', { incidentId });
            return updatedIncident;
        }
        catch (error) {
            const { logger } = require('../server');
            logger.error('Error resolving incident', { error, incidentId, resolutionNotes });
            throw error;
        }
    }
    async simulateResponse(incidentId, action, userId) {
        this.ensureInitialized();
        try {
            const incident = this.incidents.get(incidentId);
            if (!incident) {
                const { logger } = require('../server');
                logger.warn('Incident not found for simulation', { incidentId, action });
                return null;
            }
            const updatedIncident = await this.updateIncident(incidentId, {
                autonomousActionTaken: action,
                updatedAt: new Date()
            });
            await this.addTimelineEvent(incidentId, 'action_taken', `Simulation: ${action}`, userId, { action, simulation: true });
            const { logger } = require('../server');
            logger.info('Response simulation added', { incidentId, action });
            return updatedIncident;
        }
        catch (error) {
            const { logger } = require('../server');
            logger.error('Error simulating response', { error, incidentId, action });
            throw error;
        }
    }
}
exports.IncidentManagementService = IncidentManagementService;
//# sourceMappingURL=IncidentManagementService.js.map