import { Router, Request, Response } from 'express';
import { authenticateToken, authorizeRoles } from '../middleware/auth';
import { ReportingService } from '../services/ReportingService';
import { IncidentManagementService } from '../services/IncidentManagementService';
import { BehaviorModelingService } from '../services/BehaviorModelingService';
import { logger } from '../server';

const router = Router();
const incidentService = new IncidentManagementService();
const behaviorService = new BehaviorModelingService();
const reportingService = new ReportingService(incidentService, behaviorService);

// Get executive security brief
router.get('/executive-summary', authenticateToken, authorizeRoles('admin', 'analyst'), async (req: Request, res: Response) => {
  try {
    const userId = req.user?.id || 'system';
    const brief = await reportingService.generateExecutiveBrief(userId);
    res.json(brief);
  } catch (error) {
    logger.error('Error generating executive brief', { error });
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Get weekly report
router.get('/weekly', authenticateToken, authorizeRoles('admin', 'analyst'), async (req: Request, res: Response) => {
  try {
    const userId = req.user?.id || 'system';
    const weekOffset = parseInt(req.query.weekOffset as string) || 0;
    
    const report = await reportingService.generateWeeklyReport(userId, weekOffset);
    res.json(report);
  } catch (error) {
    logger.error('Error generating weekly report', { error });
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Get compliance report
router.get('/compliance', authenticateToken, authorizeRoles('admin'), async (req: Request, res: Response) => {
  try {
    const reportType = req.query.type as 'sox' | 'gdpr' | 'hipaa' | 'soc2' | 'iso27001' || 'soc2';
    const userId = req.user?.id || 'system';
    
    const report = await reportingService.generateComplianceReport(reportType, userId);
    res.json(report);
  } catch (error) {
    logger.error('Error generating compliance report', { error, reportType: req.query.type });
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Get risk profile report
router.get('/risk-profile/:userId', authenticateToken, async (req: Request, res: Response) => {
  try {
    const userId = req.params.userId;
    
    if (!userId) {
      return res.status(400).json({ error: 'User ID is required' });
    }

    const report = await reportingService.generateRiskProfileReport(userId);
    return res.json(report);
  } catch (error) {
    logger.error('Error generating risk profile report', { error, userId: req.params.userId });
    return res.status(500).json({ error: 'Internal server error' });
  }
});

// Get AI explainability report
router.get('/ai-explainability', authenticateToken, authorizeRoles('admin'), async (req: Request, res: Response) => {
  try {
    const userId = req.user?.id || 'system';
    const report = await reportingService.generateAIExplainabilityReport(userId);
    res.json(report);
  } catch (error) {
    logger.error('Error generating AI explainability report', { error });
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Export report
router.post('/export', authenticateToken, async (req: Request, res: Response) => {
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

    const exportData = await reportingService.exportReport(reportId, format as 'pdf' | 'csv' | 'json');
    return res.json(exportData);
  } catch (error) {
    logger.error('Error exporting report', { error, reportId: req.body.reportId, format: req.body.format });
    return res.status(500).json({ error: 'Internal server error' });
  }
});

// Download report - NEW ENDPOINT
router.get('/:reportId/download', authenticateToken, async (req: Request, res: Response) => {
  try {
    const reportId = req.params.reportId;
    const format = (req.query.format as 'pdf' | 'csv' | 'json') || 'json';
    
    if (!reportId) {
      return res.status(400).json({ error: 'Report ID is required' });
    }

    if (!['pdf', 'csv', 'json'].includes(format)) {
      return res.status(400).json({ error: 'Invalid format. Must be pdf, csv, or json' });
    }

    // Generate report content based on the reportId and format
    let reportData: any;
    
    // For demo purposes, we'll generate a mock report based on the reportId
    // In a real implementation, you would fetch the stored report data
    if (reportId === 'executive-summary') {
      reportData = await reportingService.generateExecutiveBrief(req.user?.id || 'system');
    } else if (reportId === 'weekly') {
      reportData = await reportingService.generateWeeklyReport(req.user?.id || 'system', 0);
    } else if (reportId === 'compliance') {
      reportData = await reportingService.generateComplianceReport('soc2', req.user?.id || 'system');
    } else if (reportId.startsWith('risk-profile-')) {
      const userId = reportId.replace('risk-profile-', '');
      reportData = await reportingService.generateRiskProfileReport(userId);
    } else if (reportId === 'ai-explainability') {
      reportData = await reportingService.generateAIExplainabilityReport(req.user?.id || 'system');
    } else {
      // For other report IDs, return a generic report
      reportData = { 
        id: reportId, 
        message: 'Report data would be retrieved from storage in a real implementation',
        generatedAt: new Date(),
        format,
        userId: req.user?.id
      };
    }

    // Set appropriate headers for file download
    let contentType: string;
    let fileName: string;
    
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
    
    // Convert data to appropriate format for download
    if (format === 'json') {
      res.send(JSON.stringify(reportData, null, 2));
    } else if (format === 'csv') {
      // Convert JSON to CSV format
      const csvContent = jsonToCsv(reportData);
      res.send(csvContent);
    } else {
      // For PDF, we'd normally generate a PDF, but for demo we'll return JSON as a fallback
      // In a real implementation, you would use a PDF generation library like pdfkit
      res.send(JSON.stringify(reportData, null, 2));
    }
    return; // Explicitly return to satisfy TypeScript
  } catch (error) {
    logger.error('Error downloading report', { error, reportId: req.params.reportId, format: req.query.format });
    res.status(500).json({ error: 'Internal server error' });
    return;
  }
});

// Get report statistics
router.get('/stats', authenticateToken, authorizeRoles('admin', 'analyst'), async (req: Request, res: Response) => {
  try {
    // In a real implementation, this would fetch report statistics
    // For demo, we'll return mock statistics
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
  } catch (error) {
    logger.error('Error getting report statistics', { error });
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Get incident trends
router.get('/incident-trends', authenticateToken, authorizeRoles('admin', 'analyst'), async (req: Request, res: Response) => {
  try {
    // In a real implementation, this would fetch incident trend data
    // For demo, we'll return mock trend data
    const trends = {
      period: 'Last 30 Days',
      totalIncidents: 45,
      bySeverity: {
        critical: 7,
        high: 12,
        medium: 18,
        low: 8
      },
      trend: 'decreasing', // compared to previous 30 days
      topCategories: [
        { category: 'Data Exfiltration', count: 12, trend: 'decreasing' },
        { category: 'Phishing', count: 18, trend: 'increasing' },
        { category: 'Unauthorized Access', count: 15, trend: 'decreasing' }
      ],
      resolutionRate: 87.2,
      avgResolutionTime: '2.4 days'
    };

    res.json(trends);
  } catch (error) {
    logger.error('Error getting incident trends', { error });
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Get security metrics dashboard
router.get('/dashboard', authenticateToken, async (req: Request, res: Response) => {
  try {
    // In a real implementation, this would fetch dashboard metrics
    // For demo, we'll return mock dashboard data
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
  } catch (error) {
    logger.error('Error getting dashboard metrics', { error });
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Helper function to convert JSON to CSV
function jsonToCsv(obj: any): string {
  if (!obj) return '';
  
  // Handle nested objects and arrays
  const flattenObject = (obj: any, prefix: string = ''): any => {
    const flattened: any = {};
    
    for (const key in obj) {
      if (obj.hasOwnProperty(key)) {
        const newKey = prefix ? `${prefix}.${key}` : key;
        
        if (obj[key] !== null && typeof obj[key] === 'object' && !Array.isArray(obj[key])) {
          Object.assign(flattened, flattenObject(obj[key], newKey));
        } else {
          flattened[newKey] = obj[key];
        }
      }
    }
    
    return flattened;
  };
  
  const flattened = flattenObject(obj);
  const keys = Object.keys(flattened);
  const values = keys.map(key => flattened[key]);
  
  // Create CSV content
  const header = keys.join(',');
  const row = values.map(value => 
    typeof value === 'string' ? `"${value.replace(/"/g, '""')}"` : value
  ).join(',');
  
  return `${header}\n${row}`;
}

export const reportRoutes = router;