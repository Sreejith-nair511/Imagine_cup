import { Incident } from '../models/Incident';
export interface TimelineEvent {
    id: string;
    incidentId: string;
    timestamp: Date;
    eventType: 'detected' | 'analyzed' | 'action_taken' | 'escalated' | 'resolved' | 'comment' | 'evidence_added';
    description: string;
    userId: string;
    metadata: any;
}
export interface IncidentFilter {
    status?: Incident['status'];
    severity?: Incident['severity'];
    assignee?: string;
    dateRange?: {
        start: Date;
        end: Date;
    };
    tags?: string[];
}
export declare class IncidentManagementService {
    private incidents;
    private timelineEvents;
    private readonly mockIncidents;
    private initialized;
    constructor();
    private ensureInitialized;
    private initializeMockIncidents;
    createIncident(incidentData: Omit<Incident, 'id' | 'createdAt' | 'updatedAt'>): Promise<Incident>;
    getIncident(incidentId: string): Promise<Incident | null>;
    getIncidents(filter?: IncidentFilter): Promise<Incident[]>;
    updateIncident(incidentId: string, updateData: Partial<Incident>): Promise<Incident | null>;
    updateIncidentStatus(incidentId: string, status: Incident['status'], userId: string, notes?: string): Promise<Incident | null>;
    assignIncident(incidentId: string, assigneeId: string, userId: string): Promise<Incident | null>;
    addTimelineEvent(incidentId: string, eventType: TimelineEvent['eventType'], description: string, userId: string, metadata?: any): Promise<TimelineEvent>;
    getIncidentTimeline(incidentId: string): Promise<TimelineEvent[]>;
    addAnalystNote(incidentId: string, note: string, userId: string): Promise<Incident | null>;
    addEvidence(incidentId: string, evidence: string, userId: string): Promise<Incident | null>;
    getIncidentsByUser(userId: string): Promise<Incident[]>;
    getIncidentStats(): Promise<{
        total: number;
        byStatus: Record<Incident['status'], number>;
        bySeverity: Record<Incident['severity'], number>;
        critical: number;
        high: number;
        medium: number;
        low: number;
    }>;
    resolveIncident(incidentId: string, resolutionNotes: string, userId: string): Promise<Incident | null>;
    simulateResponse(incidentId: string, action: string, userId: string): Promise<Incident | null>;
}
//# sourceMappingURL=IncidentManagementService.d.ts.map