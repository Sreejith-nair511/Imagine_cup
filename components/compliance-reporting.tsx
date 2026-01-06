'use client';

import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { 
  ShieldCheck,
  FileText,
  AlertTriangle,
  CheckCircle,
  XCircle,
  Clock,
  TrendingUp,
  TrendingDown,
  Users,
  Building,
  Calendar,
  Download,
  Filter,
  Search
} from 'lucide-react';

interface ComplianceStandard {
  id: string;
  name: string;
  acronym: string;
  description: string;
  status: 'compliant' | 'non-compliant' | 'in-progress';
  score: number;
  lastAudit: string;
  nextAudit: string;
  requirements: number;
  satisfied: number;
}

interface AuditTrail {
  id: string;
  timestamp: string;
  user: string;
  action: string;
  resource: string;
  status: 'success' | 'warning' | 'error';
}

const ComplianceReporting = () => {
  const [complianceStandards, setComplianceStandards] = useState<ComplianceStandard[]>([]);
  const [auditTrails, setAuditTrails] = useState<AuditTrail[]>([]);
  const [selectedStandard, setSelectedStandard] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [isLoading, setIsLoading] = useState(true);

  // Mock data for compliance standards
  useEffect(() => {
    // Simulate API call
    setTimeout(() => {
      setComplianceStandards([
        {
          id: 'gdpr',
          name: 'General Data Protection Regulation',
          acronym: 'GDPR',
          description: 'European Union regulation on data protection and privacy',
          status: 'in-progress',
          score: 85,
          lastAudit: '2023-05-15T10:30:00Z',
          nextAudit: '2024-05-15T10:30:00Z',
          requirements: 99,
          satisfied: 84
        },
        {
          id: 'sox',
          name: 'Sarbanes-Oxley Act',
          acronym: 'SOX',
          description: 'United States federal law on financial reporting and corporate accountability',
          status: 'compliant',
          score: 95,
          lastAudit: '2023-04-20T14:22:00Z',
          nextAudit: '2024-04-20T14:22:00Z',
          requirements: 11,
          satisfied: 11
        },
        {
          id: 'hipaa',
          name: 'Health Insurance Portability and Accountability Act',
          acronym: 'HIPAA',
          description: 'United States legislation that provides data privacy and security provisions',
          status: 'in-progress',
          score: 78,
          lastAudit: '2023-03-10T09:15:00Z',
          nextAudit: '2024-03-10T09:15:00Z',
          requirements: 23,
          satisfied: 18
        },
        {
          id: 'pci',
          name: 'Payment Card Industry Data Security Standard',
          acronym: 'PCI DSS',
          description: 'Payment card industry security standard for organizations handling card data',
          status: 'compliant',
          score: 92,
          lastAudit: '2023-06-01T16:45:00Z',
          nextAudit: '2024-06-01T16:45:00Z',
          requirements: 12,
          satisfied: 12
        },
        {
          id: 'iso27001',
          name: 'ISO/IEC 27001',
          acronym: 'ISO 27001',
          description: 'International standard for information security management systems',
          status: 'in-progress',
          score: 82,
          lastAudit: '2023-02-28T11:20:00Z',
          nextAudit: '2024-02-28T11:20:00Z',
          requirements: 93,
          satisfied: 76
        }
      ]);

      setAuditTrails([
        {
          id: '1',
          timestamp: '2023-06-15T10:30:00Z',
          user: 'admin@sentinelai.com',
          action: 'Created new security policy',
          resource: 'Policy Management',
          status: 'success'
        },
        {
          id: '2',
          timestamp: '2023-06-14T14:22:00Z',
          user: 'security@sentinelai.com',
          action: 'Updated access controls',
          resource: 'Access Management',
          status: 'success'
        },
        {
          id: '3',
          timestamp: '2023-06-13T09:15:00Z',
          user: 'auditor@sentinelai.com',
          action: 'Initiated compliance scan',
          resource: 'Compliance Engine',
          status: 'warning'
        },
        {
          id: '4',
          timestamp: '2023-06-12T16:45:00Z',
          user: 'sysadmin@sentinelai.com',
          action: 'Configured SIEM rules',
          resource: 'SIEM Configuration',
          status: 'success'
        },
        {
          id: '5',
          timestamp: '2023-06-11T11:20:00Z',
          user: 'compliance@sentinelai.com',
          action: 'Generated compliance report',
          resource: 'Report Engine',
          status: 'success'
        }
      ]);

      setIsLoading(false);
    }, 1000);
  }, []);

  const filteredAuditTrails = auditTrails.filter(trail => 
    trail.user.toLowerCase().includes(searchTerm.toLowerCase()) ||
    trail.action.toLowerCase().includes(searchTerm.toLowerCase()) ||
    trail.resource.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'compliant': return 'bg-green-500';
      case 'non-compliant': return 'bg-red-500';
      case 'in-progress': return 'bg-yellow-500';
      default: return 'bg-gray-500';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'compliant': return <CheckCircle className="h-4 w-4 text-green-500" />;
      case 'non-compliant': return <XCircle className="h-4 w-4 text-red-500" />;
      case 'in-progress': return <AlertTriangle className="h-4 w-4 text-yellow-500" />;
      default: return <Clock className="h-4 w-4 text-gray-500" />;
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'compliant': return 'Compliant';
      case 'non-compliant': return 'Non-Compliant';
      case 'in-progress': return 'In Progress';
      default: return 'Unknown';
    }
  };

  const getAuditStatusColor = (status: string) => {
    switch (status) {
      case 'success': return 'text-green-500';
      case 'warning': return 'text-yellow-500';
      case 'error': return 'text-red-500';
      default: return 'text-gray-500';
    }
  };

  const getAuditStatusIcon = (status: string) => {
    switch (status) {
      case 'success': return <CheckCircle className="h-4 w-4 text-green-500" />;
      case 'warning': return <AlertTriangle className="h-4 w-4 text-yellow-500" />;
      case 'error': return <XCircle className="h-4 w-4 text-red-500" />;
      default: return <Clock className="h-4 w-4 text-gray-500" />;
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold tracking-tight">Compliance Reporting</h2>
          <p className="text-muted-foreground">
            Monitor regulatory compliance across standards with audit trails
          </p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" size="sm">
            <Filter className="h-4 w-4 mr-2" />
            Filter
          </Button>
          <Button size="sm">
            <Download className="h-4 w-4 mr-2" />
            Export Report
          </Button>
        </div>
      </div>

      {/* Stats Overview */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="bg-gradient-to-br from-green-500/10 to-green-600/10 border-green-500/20">
          <CardHeader className="pb-2">
            <CardDescription className="text-green-500">Compliant Standards</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">2</div>
            <div className="text-xs text-muted-foreground flex items-center">
              <TrendingUp className="h-3 w-3 mr-1" />
              1 more than last month
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-yellow-500/10 to-yellow-600/10 border-yellow-500/20">
          <CardHeader className="pb-2">
            <CardDescription className="text-yellow-500">In Progress</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">3</div>
            <div className="text-xs text-muted-foreground">Standards being addressed</div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-blue-500/10 to-blue-600/10 border-blue-500/20">
          <CardHeader className="pb-2">
            <CardDescription className="text-blue-500">Audit Events</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">1,245</div>
            <div className="text-xs text-muted-foreground">In last 30 days</div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-purple-500/10 to-purple-600/10 border-purple-500/20">
          <CardHeader className="pb-2">
            <CardDescription className="text-purple-500">Avg. Compliance Score</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">86%</div>
            <div className="text-xs text-muted-foreground flex items-center">
              <TrendingUp className="h-3 w-3 mr-1" />
              3% improvement
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Compliance Standards */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle>Compliance Standards</CardTitle>
              <CardDescription>Regulatory standards and their compliance status</CardDescription>
            </div>
            <Badge variant="secondary" className="bg-blue-500/10 text-blue-500">
              {complianceStandards.length} standards
            </Badge>
          </div>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {complianceStandards.map((standard) => (
              <Card 
                key={standard.id} 
                className={`cursor-pointer transition-all hover:shadow-lg ${
                  selectedStandard === standard.id ? 'ring-2 ring-blue-500' : ''
                }`}
                onClick={() => setSelectedStandard(standard.id === selectedStandard ? null : standard.id)}
              >
                <CardHeader className="pb-3">
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-sm font-medium">{standard.acronym}</CardTitle>
                    <div className={`w-3 h-3 rounded-full ${getStatusColor(standard.status)}`}></div>
                  </div>
                  <div className="text-xs text-muted-foreground">{standard.name}</div>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="flex items-center">
                    <div className="flex-1">
                      <div className="flex justify-between text-sm mb-1">
                        <span className="text-muted-foreground">Compliance</span>
                        <span className="font-medium">{standard.score}%</span>
                      </div>
                      <Progress value={standard.score} className="h-2" />
                    </div>
                  </div>
                  
                  <div className="flex justify-between text-xs">
                    <span className="text-muted-foreground">Satisfied</span>
                    <span>{standard.satisfied}/{standard.requirements}</span>
                  </div>
                  
                  <div className="flex items-center text-xs text-muted-foreground">
                    <Calendar className="h-3 w-3 mr-1" />
                    <span>Next audit: {new Date(standard.nextAudit).toLocaleDateString()}</span>
                  </div>
                  
                  <div className="flex items-center justify-between pt-2">
                    <Badge 
                      variant="outline" 
                      className={`text-xs capitalize ${
                        standard.status === 'compliant' ? 'text-green-500 border-green-500' :
                        standard.status === 'non-compliant' ? 'text-red-500 border-red-500' :
                        'text-yellow-500 border-yellow-500'
                      }`}
                    >
                      {getStatusIcon(standard.status)}
                      <span className="ml-1">{getStatusText(standard.status)}</span>
                    </Badge>
                    <Button variant="outline" size="sm">
                      <FileText className="h-3 w-3 mr-1" />
                      Details
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Audit Trail */}
      <Card>
        <CardHeader>
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div>
              <CardTitle>Audit Trail</CardTitle>
              <CardDescription>Recent compliance-related activities and events</CardDescription>
            </div>
            <div className="flex gap-2">
              <div className="relative">
                <Search className="absolute left-2 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <input
                  type="text"
                  placeholder="Search audit trail..."
                  className="pl-8 pr-4 py-2 border rounded-md text-sm w-full md:w-64"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
              <Button size="sm">
                <Download className="h-4 w-4 mr-2" />
                Export
              </Button>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          {isLoading ? (
            <div className="flex items-center justify-center h-64">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-500"></div>
            </div>
          ) : (
            <div className="space-y-4">
              {filteredAuditTrails.length === 0 ? (
                <div className="text-center py-8 text-muted-foreground">
                  No audit events match your search
                </div>
              ) : (
                filteredAuditTrails.map((trail) => (
                  <Card key={trail.id} className="hover:shadow-md transition-shadow">
                    <CardContent className="p-4">
                      <div className="flex items-start gap-4">
                        <div className={`mt-0.5 ${getAuditStatusColor(trail.status)}`}>
                          {getAuditStatusIcon(trail.status)}
                        </div>
                        <div className="flex-1">
                          <div className="flex flex-col md:flex-row md:items-center justify-between gap-2">
                            <h3 className="font-semibold">{trail.action}</h3>
                            <Badge variant="outline" className="text-xs">
                              {new Date(trail.timestamp).toLocaleString()}
                            </Badge>
                          </div>
                          <p className="text-sm text-muted-foreground mt-1">
                            Performed by <span className="font-medium">{trail.user}</span> on <span className="font-medium">{trail.resource}</span>
                          </p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))
              )}
            </div>
          )}
        </CardContent>
      </Card>

      {/* Compliance Insights */}
      <Card>
        <CardHeader>
          <CardTitle>Compliance Insights</CardTitle>
          <CardDescription>Key findings and recommendations</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="border rounded-lg p-4">
              <h4 className="font-medium mb-2 flex items-center">
                <AlertTriangle className="h-4 w-4 mr-2 text-yellow-500" />
                Critical Findings
              </h4>
              <ul className="text-sm space-y-1 text-muted-foreground">
                <li className="flex items-start">
                  <XCircle className="h-3 w-3 mr-2 mt-0.5 text-red-500" />
                  <span>GDPR: Data retention policies not properly implemented</span>
                </li>
                <li className="flex items-start">
                  <XCircle className="h-3 w-3 mr-2 mt-0.5 text-red-500" />
                  <span>HIPAA: Access logs not being properly maintained</span>
                </li>
                <li className="flex items-start">
                  <XCircle className="h-3 w-3 mr-2 mt-0.5 text-red-500" />
                  <span>ISO 27001: Security training not completed for all staff</span>
                </li>
              </ul>
            </div>
            <div className="border rounded-lg p-4">
              <h4 className="font-medium mb-2 flex items-center">
                <CheckCircle className="h-4 w-4 mr-2 text-green-500" />
                Positive Trends
              </h4>
              <ul className="text-sm space-y-1 text-muted-foreground">
                <li className="flex items-start">
                  <CheckCircle className="h-3 w-3 mr-2 mt-0.5 text-green-500" />
                  <span>SOX compliance score increased by 12% this quarter</span>
                </li>
                <li className="flex items-start">
                  <CheckCircle className="h-3 w-3 mr-2 mt-0.5 text-green-500" />
                  <span>PCI DSS requirements fully satisfied</span>
                </li>
                <li className="flex items-start">
                  <CheckCircle className="h-3 w-3 mr-2 mt-0.5 text-green-500" />
                  <span>Audit trail completeness at 98%</span>
                </li>
              </ul>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default ComplianceReporting;