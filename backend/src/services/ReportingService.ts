import { Incident } from '../models/Incident';
import { UserBehaviorProfile } from '../models/UserBehaviorProfile';
import { IncidentManagementService } from './IncidentManagementService';
import { BehaviorModelingService } from './BehaviorModelingService';

let logger: any;
let initialized = false;

function ensureInitialized() {
  if (!initialized) {
    const serverModule = require('../server');
    logger = serverModule.logger;
    initialized = true;
  }
}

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
    trend: number; // percentage change
    severity: 'critical' | 'high' | 'medium';
  }[];
  autonomousImpact: {
    actionsTaken: number;
    successRate: number;
    timeSaved: string; // e.g., "14.5 hours"
    costAvoided: string; // e.g., "$2.3M"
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

export class ReportingService {
  private incidentService: IncidentManagementService;
  private behaviorService: BehaviorModelingService;

  constructor(incidentService: IncidentManagementService, behaviorService: BehaviorModelingService) {
    this.incidentService = incidentService;
    this.behaviorService = behaviorService;
    
    // Defer initialization to avoid circular dependency issues
    setImmediate(() => {
      ensureInitialized();
      logger.info('Reporting Service initialized');
    });
  }

  public async generateExecutiveBrief(userId: string): Promise<ExecutiveSecurityBrief> {
    try {
      ensureInitialized();
      logger.info('Generating executive security brief', { userId });

      // Get incidents for the last week
      const oneWeekAgo = new Date();
      oneWeekAgo.setDate(oneWeekAgo.getDate() - 7);
      
      const incidents = await this.incidentService.getIncidents({
        dateRange: { start: oneWeekAgo, end: new Date() }
      });

      // Calculate summary metrics
      const totalThreats = incidents.length;
      const criticalIncidents = incidents.filter(i => i.severity === 'critical').length;
      const highIncidents = incidents.filter(i => i.severity === 'high').length;
      const resolvedIncidents = incidents.filter(i => i.status === 'resolved').length;

      // Calculate autonomous actions (simulated)
      const autonomousActions = Math.floor(totalThreats * 0.46); // 46% of incidents handled autonomously

      const executiveBrief: ExecutiveSecurityBrief = {
        id: `brief-${Date.now()}`,
        period: 'Last 7 Days',
        generatedAt: new Date(),
        generatedBy: userId,
        summary: {
          totalThreatsDetected: totalThreats,
          incidentsPrevented: Math.floor(totalThreats * 0.75), // 75% prevention rate
          autonomousActionsTaken: autonomousActions,
          falsePositiveRate: 3.2, // 3.2% false positive rate
          aiAccuracy: 94.7, // 94.7% AI accuracy
          avgResponseTime: '2.3 seconds'
        },
        topRisks: [
          {
            category: 'Data Exfiltration Attempts',
            count: 12,
            trend: -15, // 15% decrease
            severity: 'critical'
          },
          {
            category: 'Phishing Campaigns',
            count: 28,
            trend: 8, // 8% increase
            severity: 'high'
          },
          {
            category: 'Unauthorized Access',
            count: 45,
            trend: -3, // 3% decrease
            severity: 'medium'
          }
        ],
        autonomousImpact: {
          actionsTaken: autonomousActions,
          successRate: 96.5, // 96.5% success rate
          timeSaved: '14.5 hours', // Analyst hours saved
          costAvoided: '$2.3M' // Estimated cost avoided
        },
        recommendations: [
          'Increase monitoring for phishing campaigns as they show increasing trend',
          'Review access controls for high-risk users',
          'Update AI models with latest threat patterns'
        ],
        keyMetrics: {
          detectionAccuracy: 94.7,
          responseTime: '2.3 seconds',
          falsePositiveRate: 3.2,
          analystEfficiency: 87.4 // Efficiency improvement
        }
      };

      logger.info('Executive brief generated successfully', { briefId: executiveBrief.id });
      return executiveBrief;
    } catch (error) {
      logger.error('Error generating executive brief', { error, userId });
      throw error;
    }
  }

  public async generateWeeklyReport(userId: string, weekOffset: number = 0): Promise<WeeklyReport> {
    try {
      ensureInitialized();
      logger.info('Generating weekly report', { userId, weekOffset });

      // Calculate date range for the specified week
      const endDate = new Date();
      endDate.setDate(endDate.getDate() - (weekOffset * 7));
      const startDate = new Date(endDate);
      startDate.setDate(startDate.getDate() - 7);

      // Get incidents for the week
      const incidents = await this.incidentService.getIncidents({
        dateRange: { start: startDate, end: endDate }
      });

      // Calculate by severity
      const bySeverity = {
        critical: incidents.filter(i => i.severity === 'critical').length,
        high: incidents.filter(i => i.severity === 'high').length,
        medium: incidents.filter(i => i.severity === 'medium').length,
        low: incidents.filter(i => i.severity === 'low').length
      };

      // Get top affected users (simulated)
      const topAffectedUsers = [
        { userId: 'user-1', userName: 'John Doe', incidentCount: 3 },
        { userId: 'user-2', userName: 'Sarah Chen', incidentCount: 5 },
        { userId: 'user-3', userName: 'Michael Torres', incidentCount: 2 }
      ];

      // Security trends (simulated)
      const securityTrends: {
        category: string;
        current: number;
        previous: number;
        trend: 'up' | 'down' | 'stable';
      }[] = [
        { category: 'Phishing', current: 28, previous: 25, trend: 'up' },
        { category: 'Data Exfil', current: 12, previous: 15, trend: 'down' },
        { category: 'Unauthorized Access', current: 45, previous: 47, trend: 'down' }
      ];

      // Autonomous actions (simulated)
      const autonomousActions = [
        { actionType: 'MFA Enforcement', count: 23, successRate: 96 },
        { actionType: 'Access Restrictions', count: 15, successRate: 100 },
        { actionType: 'Session Terminations', count: 8, successRate: 100 }
      ];

      const report: WeeklyReport = {
        period: `${startDate.toISOString().split('T')[0]} to ${endDate.toISOString().split('T')[0]}`,
        startDate,
        endDate,
        totalIncidents: incidents.length,
        bySeverity,
        topAffectedUsers,
        securityTrends,
        autonomousActions,
        analystActivity: {
          incidentsReviewed: incidents.length,
          timeSpent: '24.5 hours', // Simulated
          resolutionRate: 87 // 87% resolution rate
        }
      };

      logger.info('Weekly report generated successfully', { startDate, endDate });
      return report;
    } catch (error) {
      logger.error('Error generating weekly report', { error, userId, weekOffset });
      throw error;
    }
  }

  public async generateComplianceReport(
    reportType: 'sox' | 'gdpr' | 'hipaa' | 'soc2' | 'iso27001',
    userId: string
  ): Promise<ComplianceReport> {
    try {
      ensureInitialized();
      logger.info('Generating compliance report', { reportType, userId });

      // Get recent incidents for compliance report
      const recentIncidents = await this.incidentService.getIncidents({
        dateRange: { 
          start: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000), // Last 30 days
          end: new Date()
        }
      });

      // Define compliance requirements based on report type
      const requirements = this.getComplianceRequirements(reportType);

      // Calculate compliance score
      const compliantCount = requirements.filter(r => r.status === 'compliant').length;
      const complianceScore = (compliantCount / requirements.length) * 100;

      const report: ComplianceReport = {
        id: `compliance-${reportType}-${Date.now()}`,
        period: 'Last 30 Days',
        reportType,
        requirements,
        incidents: recentIncidents,
        recommendations: [
          'Review access controls for critical systems',
          'Update security policies to reflect new regulations',
          'Schedule security awareness training for all employees'
        ],
        complianceScore
      };

      logger.info('Compliance report generated successfully', { reportId: report.id, reportType });
      return report;
    } catch (error) {
      logger.error('Error generating compliance report', { error, reportType, userId });
      throw error;
    }
  }

  private getComplianceRequirements(reportType: string): ComplianceReport['requirements'] {
    // Define requirements based on report type
    let requirements: ComplianceReport['requirements'] = [];

    switch (reportType) {
      case 'soc2':
        requirements = [
          {
            requirement: 'A1.1 - Access Control Policies',
            status: 'compliant',
            evidence: ['Policy A1.1', 'Access logs', 'User access reviews'],
            lastChecked: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000) // 2 days ago
          },
          {
            requirement: 'CC6.1 - Logical Access',
            status: 'compliant',
            evidence: ['Access control matrix', 'Role definitions', 'Access reviews'],
            lastChecked: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000) // 1 day ago
          },
          {
            requirement: 'CC7.2 - Security Monitoring',
            status: 'pending',
            evidence: [],
            lastChecked: new Date(Date.now() - 15 * 24 * 60 * 60 * 1000) // 15 days ago
          }
        ];
        break;
      case 'gdpr':
        requirements = [
          {
            requirement: 'Article 32 - Security of Processing',
            status: 'compliant',
            evidence: ['Data encryption', 'Access controls', 'Security policies'],
            lastChecked: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000) // 5 days ago
          },
          {
            requirement: 'Article 30 - Records of Processing',
            status: 'compliant',
            evidence: ['Data processing records', 'Audit logs'],
            lastChecked: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000) // 3 days ago
          }
        ];
        break;
      case 'iso27001':
        requirements = [
          {
            requirement: 'A.9.1.1 - Access Control Policy',
            status: 'compliant',
            evidence: ['Access control policy', 'User access management'],
            lastChecked: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000) // 7 days ago
          },
          {
            requirement: 'A.12.4.1 - Event Logging',
            status: 'non-compliant',
            evidence: [],
            lastChecked: new Date(Date.now() - 20 * 24 * 60 * 60 * 1000) // 20 days ago
          }
        ];
        break;
      default:
        // Default requirements for other types
        requirements = [
          {
            requirement: 'Security Incident Response',
            status: 'compliant',
            evidence: ['Incident response procedures', 'Training records'],
            lastChecked: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000) // 10 days ago
          }
        ];
    }

    return requirements;
  }

  public async generateRiskProfileReport(userId: string): Promise<any> {
    try {
      ensureInitialized();
      logger.info('Generating risk profile report', { userId });

      // Get user behavior profile
      const profile = await this.behaviorService.getRiskProfile(userId);
      if (!profile) {
        throw new Error(`User profile not found for user: ${userId}`);
      }

      // Get risk trend
      const riskTrend = await this.behaviorService.getRiskTrend(userId, 30); // Last 30 days

      // Calculate risk level
      const riskLevel = this.behaviorService.getRiskLevel(profile.currentRiskScore);

      const report = {
        userId: profile.userId,
        email: profile.email,
        department: profile.department,
        currentRiskScore: profile.currentRiskScore,
        riskLevel,
        riskTrend,
        anomalies: profile.anomalies,
        baseline: profile.baseline,
        lastUpdated: profile.lastUpdated,
        recommendations: this.generateRiskRecommendations(profile)
      };

      logger.info('Risk profile report generated successfully', { userId });
      return report;
    } catch (error) {
      logger.error('Error generating risk profile report', { error, userId });
      throw error;
    }
  }

  private generateRiskRecommendations(profile: UserBehaviorProfile): string[] {
    const recommendations: string[] = [];

    if (profile.currentRiskScore > 70) {
      recommendations.push('High risk score detected - recommend immediate security review');
    }

    if (profile.anomalies.length > 3) {
      recommendations.push('Multiple anomalies detected - recommend behavior analysis');
    }

    if (profile.currentRiskScore > 50 && profile.anomalies.some(a => a.severity === 'high')) {
      recommendations.push('High severity anomalies detected - recommend access restriction');
    }

    if (recommendations.length === 0) {
      recommendations.push('Risk profile appears normal - continue standard monitoring');
    }

    return recommendations;
  }

  public async generateAIExplainabilityReport(userId: string): Promise<any> {
    try {
      ensureInitialized();
      logger.info('Generating AI explainability report', { userId });

      // This would typically aggregate information about AI decisions
      // For demo, we'll return simulated data
      const report = {
        period: 'Last 30 Days',
        totalAIDecisions: 156,
        autonomousActions: 72,
        humanOverrides: 8,
        aiAccuracy: 94.7,
        confidenceThresholdCompliance: 98.5, // Percentage of decisions meeting confidence threshold
        biasDetectionResults: 'No significant bias detected',
        responsibleAIChecks: {
          fairness: 'Passed',
          explainability: 'Passed',
          humanOversight: 'Maintained',
          auditability: 'Maintained'
        },
        decisionBreakdown: {
          'MFA Required': 28,
          'Access Restricted': 15,
          'Monitoring Activated': 22,
          'Analyst Alerted': 7
        },
        confidenceDistribution: {
          'High Confidence (90-100%)': 65,
          'Medium Confidence (70-89%)': 25,
          'Low Confidence (50-69%)': 10
        }
      };

      logger.info('AI explainability report generated successfully');
      return report;
    } catch (error) {
      logger.error('Error generating AI explainability report', { error, userId });
      throw error;
    }
  }

  public async exportReport(reportId: string, format: 'pdf' | 'csv' | 'json'): Promise<any> {
    try {
      ensureInitialized();
      logger.info('Exporting report', { reportId, format });

      // In a real implementation, this would generate the appropriate file format
      // For demo, we'll return a placeholder
      const exportData = {
        reportId,
        format,
        exportedAt: new Date(),
        size: '1.2MB', // Simulated
        downloadUrl: `/api/reports/${reportId}/download?format=${format}`
      };

      logger.info('Report export prepared', { reportId, format });
      return exportData;
    } catch (error) {
      logger.error('Error exporting report', { error, reportId, format });
      throw error;
    }
  }
}