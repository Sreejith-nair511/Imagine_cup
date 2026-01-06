"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ReportingService = void 0;
let logger;
let initialized = false;
function ensureInitialized() {
    if (!initialized) {
        const serverModule = require('../server');
        logger = serverModule.logger;
        initialized = true;
    }
}
class ReportingService {
    constructor(incidentService, behaviorService) {
        this.incidentService = incidentService;
        this.behaviorService = behaviorService;
        setImmediate(() => {
            ensureInitialized();
            logger.info('Reporting Service initialized');
        });
    }
    async generateExecutiveBrief(userId) {
        try {
            ensureInitialized();
            logger.info('Generating executive security brief', { userId });
            const oneWeekAgo = new Date();
            oneWeekAgo.setDate(oneWeekAgo.getDate() - 7);
            const incidents = await this.incidentService.getIncidents({
                dateRange: { start: oneWeekAgo, end: new Date() }
            });
            const totalThreats = incidents.length;
            const criticalIncidents = incidents.filter(i => i.severity === 'critical').length;
            const highIncidents = incidents.filter(i => i.severity === 'high').length;
            const resolvedIncidents = incidents.filter(i => i.status === 'resolved').length;
            const autonomousActions = Math.floor(totalThreats * 0.46);
            const executiveBrief = {
                id: `brief-${Date.now()}`,
                period: 'Last 7 Days',
                generatedAt: new Date(),
                generatedBy: userId,
                summary: {
                    totalThreatsDetected: totalThreats,
                    incidentsPrevented: Math.floor(totalThreats * 0.75),
                    autonomousActionsTaken: autonomousActions,
                    falsePositiveRate: 3.2,
                    aiAccuracy: 94.7,
                    avgResponseTime: '2.3 seconds'
                },
                topRisks: [
                    {
                        category: 'Data Exfiltration Attempts',
                        count: 12,
                        trend: -15,
                        severity: 'critical'
                    },
                    {
                        category: 'Phishing Campaigns',
                        count: 28,
                        trend: 8,
                        severity: 'high'
                    },
                    {
                        category: 'Unauthorized Access',
                        count: 45,
                        trend: -3,
                        severity: 'medium'
                    }
                ],
                autonomousImpact: {
                    actionsTaken: autonomousActions,
                    successRate: 96.5,
                    timeSaved: '14.5 hours',
                    costAvoided: '$2.3M'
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
                    analystEfficiency: 87.4
                }
            };
            logger.info('Executive brief generated successfully', { briefId: executiveBrief.id });
            return executiveBrief;
        }
        catch (error) {
            logger.error('Error generating executive brief', { error, userId });
            throw error;
        }
    }
    async generateWeeklyReport(userId, weekOffset = 0) {
        try {
            ensureInitialized();
            logger.info('Generating weekly report', { userId, weekOffset });
            const endDate = new Date();
            endDate.setDate(endDate.getDate() - (weekOffset * 7));
            const startDate = new Date(endDate);
            startDate.setDate(startDate.getDate() - 7);
            const incidents = await this.incidentService.getIncidents({
                dateRange: { start: startDate, end: endDate }
            });
            const bySeverity = {
                critical: incidents.filter(i => i.severity === 'critical').length,
                high: incidents.filter(i => i.severity === 'high').length,
                medium: incidents.filter(i => i.severity === 'medium').length,
                low: incidents.filter(i => i.severity === 'low').length
            };
            const topAffectedUsers = [
                { userId: 'user-1', userName: 'John Doe', incidentCount: 3 },
                { userId: 'user-2', userName: 'Sarah Chen', incidentCount: 5 },
                { userId: 'user-3', userName: 'Michael Torres', incidentCount: 2 }
            ];
            const securityTrends = [
                { category: 'Phishing', current: 28, previous: 25, trend: 'up' },
                { category: 'Data Exfil', current: 12, previous: 15, trend: 'down' },
                { category: 'Unauthorized Access', current: 45, previous: 47, trend: 'down' }
            ];
            const autonomousActions = [
                { actionType: 'MFA Enforcement', count: 23, successRate: 96 },
                { actionType: 'Access Restrictions', count: 15, successRate: 100 },
                { actionType: 'Session Terminations', count: 8, successRate: 100 }
            ];
            const report = {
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
                    timeSpent: '24.5 hours',
                    resolutionRate: 87
                }
            };
            logger.info('Weekly report generated successfully', { startDate, endDate });
            return report;
        }
        catch (error) {
            logger.error('Error generating weekly report', { error, userId, weekOffset });
            throw error;
        }
    }
    async generateComplianceReport(reportType, userId) {
        try {
            ensureInitialized();
            logger.info('Generating compliance report', { reportType, userId });
            const recentIncidents = await this.incidentService.getIncidents({
                dateRange: {
                    start: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000),
                    end: new Date()
                }
            });
            const requirements = this.getComplianceRequirements(reportType);
            const compliantCount = requirements.filter(r => r.status === 'compliant').length;
            const complianceScore = (compliantCount / requirements.length) * 100;
            const report = {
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
        }
        catch (error) {
            logger.error('Error generating compliance report', { error, reportType, userId });
            throw error;
        }
    }
    getComplianceRequirements(reportType) {
        let requirements = [];
        switch (reportType) {
            case 'soc2':
                requirements = [
                    {
                        requirement: 'A1.1 - Access Control Policies',
                        status: 'compliant',
                        evidence: ['Policy A1.1', 'Access logs', 'User access reviews'],
                        lastChecked: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000)
                    },
                    {
                        requirement: 'CC6.1 - Logical Access',
                        status: 'compliant',
                        evidence: ['Access control matrix', 'Role definitions', 'Access reviews'],
                        lastChecked: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000)
                    },
                    {
                        requirement: 'CC7.2 - Security Monitoring',
                        status: 'pending',
                        evidence: [],
                        lastChecked: new Date(Date.now() - 15 * 24 * 60 * 60 * 1000)
                    }
                ];
                break;
            case 'gdpr':
                requirements = [
                    {
                        requirement: 'Article 32 - Security of Processing',
                        status: 'compliant',
                        evidence: ['Data encryption', 'Access controls', 'Security policies'],
                        lastChecked: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000)
                    },
                    {
                        requirement: 'Article 30 - Records of Processing',
                        status: 'compliant',
                        evidence: ['Data processing records', 'Audit logs'],
                        lastChecked: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000)
                    }
                ];
                break;
            case 'iso27001':
                requirements = [
                    {
                        requirement: 'A.9.1.1 - Access Control Policy',
                        status: 'compliant',
                        evidence: ['Access control policy', 'User access management'],
                        lastChecked: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000)
                    },
                    {
                        requirement: 'A.12.4.1 - Event Logging',
                        status: 'non-compliant',
                        evidence: [],
                        lastChecked: new Date(Date.now() - 20 * 24 * 60 * 60 * 1000)
                    }
                ];
                break;
            default:
                requirements = [
                    {
                        requirement: 'Security Incident Response',
                        status: 'compliant',
                        evidence: ['Incident response procedures', 'Training records'],
                        lastChecked: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000)
                    }
                ];
        }
        return requirements;
    }
    async generateRiskProfileReport(userId) {
        try {
            ensureInitialized();
            logger.info('Generating risk profile report', { userId });
            const profile = await this.behaviorService.getRiskProfile(userId);
            if (!profile) {
                throw new Error(`User profile not found for user: ${userId}`);
            }
            const riskTrend = await this.behaviorService.getRiskTrend(userId, 30);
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
        }
        catch (error) {
            logger.error('Error generating risk profile report', { error, userId });
            throw error;
        }
    }
    generateRiskRecommendations(profile) {
        const recommendations = [];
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
    async generateAIExplainabilityReport(userId) {
        try {
            ensureInitialized();
            logger.info('Generating AI explainability report', { userId });
            const report = {
                period: 'Last 30 Days',
                totalAIDecisions: 156,
                autonomousActions: 72,
                humanOverrides: 8,
                aiAccuracy: 94.7,
                confidenceThresholdCompliance: 98.5,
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
        }
        catch (error) {
            logger.error('Error generating AI explainability report', { error, userId });
            throw error;
        }
    }
    async exportReport(reportId, format) {
        try {
            ensureInitialized();
            logger.info('Exporting report', { reportId, format });
            const exportData = {
                reportId,
                format,
                exportedAt: new Date(),
                size: '1.2MB',
                downloadUrl: `/api/reports/${reportId}/download?format=${format}`
            };
            logger.info('Report export prepared', { reportId, format });
            return exportData;
        }
        catch (error) {
            logger.error('Error exporting report', { error, reportId, format });
            throw error;
        }
    }
}
exports.ReportingService = ReportingService;
//# sourceMappingURL=ReportingService.js.map