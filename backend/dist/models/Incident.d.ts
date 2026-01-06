export interface Incident {
    id: string;
    title: string;
    description: string;
    severity: 'critical' | 'high' | 'medium' | 'low';
    status: 'active' | 'investigating' | 'resolved' | 'false-positive';
    assignee: string | null;
    affectedUsers: string[];
    detectedAt: Date;
    resolvedAt: Date | null;
    tags: string[];
    aiConfidence: number;
    createdBy: string;
    createdAt: Date;
    updatedAt: Date;
    riskScore: number;
    explanationId?: string;
    autonomousActionTaken?: string;
    humanOverride?: boolean;
    analystNotes?: string;
}
//# sourceMappingURL=Incident.d.ts.map