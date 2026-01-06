import { Incident } from '../models/Incident';
import { IncidentManagementService } from './IncidentManagementService';
import { BehaviorModelingService } from './BehaviorModelingService';
export interface ExecutiveSecurityBrief {
    id: string;
    period: string;
    generatedAt: Date;
    generatedBy: string;
    summary: {
        totalThreatsDetected: number;
        incidentsPrevented: number;
        autonomousActionsTaken: number;
        falsePositiveRate: number;
        aiAccuracy: number;
        avgResponseTime: string;
    };
    topRisks: {
        category: string;
        count: number;
        trend: number;
        severity: 'critical' | 'high' | 'medium';
    }[];
    autonomousImpact: {
        actionsTaken: number;
        successRate: number;
        timeSaved: string;
        costAvoided: string;
    };
    recommendations: string[];
    keyMetrics: {
        detectionAccuracy: number;
        responseTime: string;
        falsePositiveRate: number;
        analystEfficiency: number;
    };
}
export interface WeeklyReport {
    period: string;
    startDate: Date;
    endDate: Date;
    totalIncidents: number;
    bySeverity: {
        critical: number;
        high: number;
        medium: number;
        low: number;
    };
    topAffectedUsers: {
        userId: string;
        userName: string;
        incidentCount: number;
    }[];
    securityTrends: {
        category: string;
        current: number;
        previous: number;
        trend: 'up' | 'down' | 'stable';
    }[];
    autonomousActions: {
        actionType: string;
        count: number;
        successRate: number;
    }[];
    analystActivity: {
        incidentsReviewed: number;
        timeSpent: string;
        resolutionRate: number;
    };
}
export interface ComplianceReport {
    id: string;
    period: string;
    reportType: 'sox' | 'gdpr' | 'hipaa' | 'soc2' | 'iso27001';
    requirements: {
        requirement: string;
        status: 'compliant' | 'non-compliant' | 'pending';
        evidence: string[];
        lastChecked: Date;
    }[];
    incidents: Incident[];
    recommendations: string[];
    complianceScore: number;
}
export declare class ReportingService {
    private incidentService;
    private behaviorService;
    constructor(incidentService: IncidentManagementService, behaviorService: BehaviorModelingService);
    generateExecutiveBrief(userId: string): Promise<ExecutiveSecurityBrief>;
    generateWeeklyReport(userId: string, weekOffset?: number): Promise<WeeklyReport>;
    generateComplianceReport(reportType: 'sox' | 'gdpr' | 'hipaa' | 'soc2' | 'iso27001', userId: string): Promise<ComplianceReport>;
    private getComplianceRequirements;
    generateRiskProfileReport(userId: string): Promise<any>;
    private generateRiskRecommendations;
    generateAIExplainabilityReport(userId: string): Promise<any>;
    exportReport(reportId: string, format: 'pdf' | 'csv' | 'json'): Promise<any>;
}
//# sourceMappingURL=ReportingService.d.ts.map