"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.reportRoutes = void 0;
const express_1 = require("express");
const auth_1 = require("../middleware/auth");
const ReportingService_1 = require("../services/ReportingService");
const IncidentManagementService_1 = require("../services/IncidentManagementService");
const BehaviorModelingService_1 = require("../services/BehaviorModelingService");
const server_1 = require("../server");
const router = (0, express_1.Router)();
const incidentService = new IncidentManagementService_1.IncidentManagementService();
const behaviorService = new BehaviorModelingService_1.BehaviorModelingService();
const reportingService = new ReportingService_1.ReportingService(incidentService, behaviorService);
router.get('/executive-summary', auth_1.authenticateToken, (0, auth_1.authorizeRoles)('admin', 'analyst'), async (req, res) => {
    try {
        const userId = req.user?.id || 'system';
        const brief = await reportingService.generateExecutiveBrief(userId);
        res.json(brief);
    }
    catch (error) {
        server_1.logger.error('Error generating executive brief', { error });
        res.status(500).json({ error: 'Internal server error' });
    }
});
router.get('/weekly', auth_1.authenticateToken, (0, auth_1.authorizeRoles)('admin', 'analyst'), async (req, res) => {
    try {
        const userId = req.user?.id || 'system';
        const weekOffset = parseInt(req.query.weekOffset) || 0;
        const report = await reportingService.generateWeeklyReport(userId, weekOffset);
        res.json(report);
    }
    catch (error) {
        server_1.logger.error('Error generating weekly report', { error });
        res.status(500).json({ error: 'Internal server error' });
    }
});
router.get('/compliance', auth_1.authenticateToken, (0, auth_1.authorizeRoles)('admin'), async (req, res) => {
    try {
        const reportType = req.query.type || 'soc2';
        const userId = req.user?.id || 'system';
        const report = await reportingService.generateComplianceReport(reportType, userId);
        res.json(report);
    }
    catch (error) {
        server_1.logger.error('Error generating compliance report', { error, reportType: req.query.type });
        res.status(500).json({ error: 'Internal server error' });
    }
});
router.get('/risk-profile/:userId', auth_1.authenticateToken, async (req, res) => {
    try {
        const userId = req.params.userId;
        if (!userId) {
            return res.status(400).json({ error: 'User ID is required' });
        }
        const report = await reportingService.generateRiskProfileReport(userId);
        return res.json(report);
    }
    catch (error) {
        server_1.logger.error('Error generating risk profile report', { error, userId: req.params.userId });
        return res.status(500).json({ error: 'Internal server error' });
    }
});
router.get('/ai-explainability', auth_1.authenticateToken, (0, auth_1.authorizeRoles)('admin'), async (req, res) => {
    try {
        const userId = req.user?.id || 'system';
        const report = await reportingService.generateAIExplainabilityReport(userId);
        res.json(report);
    }
    catch (error) {
        server_1.logger.error('Error generating AI explainability report', { error });
        res.status(500).json({ error: 'Internal server error' });
    }
});
router.post('/export', auth_1.authenticateToken, async (req, res) => {
    try {
        const { reportId, format } = req.body;
        if (!reportId) {
            return res.status(400).json({ error: 'Report ID is required' });
        }
        if (!format) {
            return res.status(400).json({ error: 'Format is required (pdf, csv, json)' });
        }
        if (!['pdf', 'csv', 'json'].includes(format)) {
            return res.status(400).json({ error: 'Invalid format. Must be pdf, csv, or json' });
        }
        const exportData = await reportingService.exportReport(reportId, format);
        return res.json(exportData);
    }
    catch (error) {
        server_1.logger.error('Error exporting report', { error, reportId: req.body.reportId, format: req.body.format });
        return res.status(500).json({ error: 'Internal server error' });
    }
});
router.get('/:reportId/download', auth_1.authenticateToken, async (req, res) => {
    try {
        const reportId = req.params.reportId;
        const format = req.query.format || 'json';
        if (!reportId) {
            return res.status(400).json({ error: 'Report ID is required' });
        }
        if (!['pdf', 'csv', 'json'].includes(format)) {
            return res.status(400).json({ error: 'Invalid format. Must be pdf, csv, or json' });
        }
        let reportData;
        if (reportId === 'executive-summary') {
            reportData = await reportingService.generateExecutiveBrief(req.user?.id || 'system');
        }
        else if (reportId === 'weekly') {
            reportData = await reportingService.generateWeeklyReport(req.user?.id || 'system', 0);
        }
        else if (reportId === 'compliance') {
            reportData = await reportingService.generateComplianceReport('soc2', req.user?.id || 'system');
        }
        else if (reportId.startsWith('risk-profile-')) {
            const userId = reportId.replace('risk-profile-', '');
            reportData = await reportingService.generateRiskProfileReport(userId);
        }
        else if (reportId === 'ai-explainability') {
            reportData = await reportingService.generateAIExplainabilityReport(req.user?.id || 'system');
        }
        else {
            reportData = {
                id: reportId,
                message: 'Report data would be retrieved from storage in a real implementation',
                generatedAt: new Date(),
                format,
                userId: req.user?.id
            };
        }
        let contentType;
        let fileName;
        switch (format) {
            case 'pdf':
                contentType = 'application/pdf';
                fileName = `${reportId || 'report'}.pdf`;
                break;
            case 'csv':
                contentType = 'text/csv';
                fileName = `${reportId || 'report'}.csv`;
                break;
            case 'json':
            default:
                contentType = 'application/json';
                fileName = `${reportId || 'report'}.json`;
                break;
        }
        res.setHeader('Content-Type', contentType);
        res.setHeader('Content-Disposition', `attachment; filename="${fileName}"`);
        if (format === 'json') {
            res.send(JSON.stringify(reportData, null, 2));
        }
        else if (format === 'csv') {
            const csvContent = jsonToCsv(reportData);
            res.send(csvContent);
        }
        else {
            res.send(JSON.stringify(reportData, null, 2));
        }
        return;
    }
    catch (error) {
        server_1.logger.error('Error downloading report', { error, reportId: req.params.reportId, format: req.query.format });
        res.status(500).json({ error: 'Internal server error' });
        return;
    }
});
router.get('/stats', auth_1.authenticateToken, (0, auth_1.authorizeRoles)('admin', 'analyst'), async (req, res) => {
    try {
        const stats = {
            totalReportsGenerated: 47,
            reportsThisWeek: 12,
            executiveBriefs: 3,
            weeklyReports: 8,
            complianceReports: 1,
            riskProfiles: 25,
            aiReports: 1,
            mostRequested: 'executive-summary',
            avgGenerationTime: '2.3s'
        };
        res.json(stats);
    }
    catch (error) {
        server_1.logger.error('Error getting report statistics', { error });
        res.status(500).json({ error: 'Internal server error' });
    }
});
router.get('/incident-trends', auth_1.authenticateToken, (0, auth_1.authorizeRoles)('admin', 'analyst'), async (req, res) => {
    try {
        const trends = {
            period: 'Last 30 Days',
            totalIncidents: 45,
            bySeverity: {
                critical: 7,
                high: 12,
                medium: 18,
                low: 8
            },
            trend: 'decreasing',
            topCategories: [
                { category: 'Data Exfiltration', count: 12, trend: 'decreasing' },
                { category: 'Phishing', count: 18, trend: 'increasing' },
                { category: 'Unauthorized Access', count: 15, trend: 'decreasing' }
            ],
            resolutionRate: 87.2,
            avgResolutionTime: '2.4 days'
        };
        res.json(trends);
    }
    catch (error) {
        server_1.logger.error('Error getting incident trends', { error });
        res.status(500).json({ error: 'Internal server error' });
    }
});
router.get('/dashboard', auth_1.authenticateToken, async (req, res) => {
    try {
        const dashboard = {
            period: 'Last 7 Days',
            keyMetrics: {
                totalThreats: 156,
                incidentsDetected: 45,
                incidentsResolved: 38,
                autonomousActions: 72,
                aiAccuracy: 94.7,
                avgResponseTime: '2.3 seconds',
                falsePositiveRate: 3.2,
                analystEfficiency: 87.4
            },
            riskDistribution: {
                critical: 7,
                high: 12,
                medium: 18,
                low: 8
            },
            topAffectedUsers: [
                { userId: 'user-1', userName: 'John Doe', riskScore: 15, incidents: 1 },
                { userId: 'user-2', userName: 'Sarah Chen', riskScore: 85, incidents: 5 },
                { userId: 'user-3', userName: 'Michael Torres', riskScore: 23, incidents: 3 }
            ],
            securityTrends: [
                { category: 'Phishing', current: 28, previous: 25, trend: 'up' },
                { category: 'Data Exfil', current: 12, previous: 15, trend: 'down' },
                { category: 'Unauthorized Access', current: 45, previous: 47, trend: 'down' }
            ],
            autonomousImpact: {
                actionsTaken: 46,
                successRate: 96.5,
                timeSaved: '14.5 hours',
                costAvoided: '$2.3M'
            }
        };
        res.json(dashboard);
    }
    catch (error) {
        server_1.logger.error('Error getting dashboard metrics', { error });
        res.status(500).json({ error: 'Internal server error' });
    }
});
function jsonToCsv(obj) {
    if (!obj)
        return '';
    const flattenObject = (obj, prefix = '') => {
        const flattened = {};
        for (const key in obj) {
            if (obj.hasOwnProperty(key)) {
                const newKey = prefix ? `${prefix}.${key}` : key;
                if (obj[key] !== null && typeof obj[key] === 'object' && !Array.isArray(obj[key])) {
                    Object.assign(flattened, flattenObject(obj[key], newKey));
                }
                else {
                    flattened[newKey] = obj[key];
                }
            }
        }
        return flattened;
    };
    const flattened = flattenObject(obj);
    const keys = Object.keys(flattened);
    const values = keys.map(key => flattened[key]);
    const header = keys.join(',');
    const row = values.map(value => typeof value === 'string' ? `"${value.replace(/"/g, '""')}"` : value).join(',');
    return `${header}\n${row}`;
}
exports.reportRoutes = router;
//# sourceMappingURL=reportRoutes.js.map