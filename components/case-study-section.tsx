'use client';

import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { 
  TrendingUp,
  TrendingDown,
  Shield,
  Activity,
  AlertTriangle,
  Users,
  DollarSign,
  Clock,
  Calendar,
  BarChart3,
  Target,
  CheckCircle,
  ArrowRight,
  ArrowDown,
  Star
} from 'lucide-react';

const CaseStudySection = () => {
  const [activeTab, setActiveTab] = useState('metrics');
  const [selectedScenario, setSelectedScenario] = useState('retail');

  // Mock data for case studies
  const caseStudies = {
    retail: {
      name: 'Retail Corporation',
      description: 'Mid-sized retail company with 500+ employees across 20 locations',
      before: {
        incidents: 42,
        avgResponseTime: 120, // minutes
        falsePositives: 85,
        securityStaff: 12,
        annualCost: 1200000, // $1.2M
        riskScore: 78
      },
      after: {
        incidents: 8,
        avgResponseTime: 15, // minutes
        falsePositives: 12,
        securityStaff: 8,
        annualCost: 750000, // $750K
        riskScore: 22
      },
      roi: {
        costSavings: 450000, // $450K saved annually
        efficiencyGain: 80, // 80% improvement
        timeSaved: 105, // minutes saved per incident
        staffReduction: 4 // FTE reduction
      }
    },
    healthcare: {
      name: 'Healthcare Network',
      description: 'Regional healthcare network with 8 hospitals and 50+ clinics',
      before: {
        incidents: 35,
        avgResponseTime: 180, // minutes
        falsePositives: 92,
        securityStaff: 18,
        annualCost: 2100000, // $2.1M
        riskScore: 85
      },
      after: {
        incidents: 5,
        avgResponseTime: 12, // minutes
        falsePositives: 8,
        securityStaff: 12,
        annualCost: 1300000, // $1.3M
        riskScore: 18
      },
      roi: {
        costSavings: 800000, // $800K saved annually
        efficiencyGain: 85, // 85% improvement
        timeSaved: 168, // minutes saved per incident
        staffReduction: 6 // FTE reduction
      }
    },
    finance: {
      name: 'Financial Services',
      description: 'Regional bank with 15 branches and online services',
      before: {
        incidents: 28,
        avgResponseTime: 90, // minutes
        falsePositives: 78,
        securityStaff: 10,
        annualCost: 1800000, // $1.8M
        riskScore: 72
      },
      after: {
        incidents: 4,
        avgResponseTime: 8, // minutes
        falsePositives: 6,
        securityStaff: 7,
        annualCost: 1100000, // $1.1M
        riskScore: 15
      },
      roi: {
        costSavings: 700000, // $700K saved annually
        efficiencyGain: 88, // 88% improvement
        timeSaved: 82, // minutes saved per incident
        staffReduction: 3 // FTE reduction
      }
    }
  };

  const currentCase = caseStudies[selectedScenario as keyof typeof caseStudies];

  // Calculate percentage change
  const calculateChange = (before: number, after: number) => {
    return Math.round(((before - after) / before) * 100);
  };

  return (
    <div className="space-y-6">
      <div className="text-center max-w-3xl mx-auto">
        <Badge variant="secondary" className="bg-gradient-to-r from-blue-500/10 to-purple-500/10 text-blue-500 mb-4">
          PROVEN RESULTS
        </Badge>
        <h2 className="text-3xl font-bold tracking-tight">Real-World Impact</h2>
        <p className="text-lg text-muted-foreground mt-2">
          See how organizations like yours have transformed their cybersecurity posture with SentinelAI
        </p>
      </div>

      {/* Case Study Selector */}
      <div className="flex flex-wrap justify-center gap-2">
        <Button
          variant={selectedScenario === 'retail' ? 'default' : 'outline'}
          onClick={() => setSelectedScenario('retail')}
          className="flex items-center"
        >
          <Target className="h-4 w-4 mr-2" />
          Retail Case Study
        </Button>
        <Button
          variant={selectedScenario === 'healthcare' ? 'default' : 'outline'}
          onClick={() => setSelectedScenario('healthcare')}
          className="flex items-center"
        >
          <Target className="h-4 w-4 mr-2" />
          Healthcare Case Study
        </Button>
        <Button
          variant={selectedScenario === 'finance' ? 'default' : 'outline'}
          onClick={() => setSelectedScenario('finance')}
          className="flex items-center"
        >
          <Target className="h-4 w-4 mr-2" />
          Finance Case Study
        </Button>
      </div>

      {/* Organization Info */}
      <Card className="bg-gradient-to-br from-blue-500/5 to-purple-500/5 border-blue-500/20">
        <CardContent className="p-6">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <h3 className="text-xl font-bold">{currentCase.name}</h3>
              <p className="text-muted-foreground">{currentCase.description}</p>
            </div>
            <div className="flex items-center gap-4">
              <div className="text-center">
                <div className="text-2xl font-bold text-green-500">
                  {calculateChange(currentCase.before.riskScore, currentCase.after.riskScore)}%
                </div>
                <div className="text-xs text-muted-foreground">Risk Reduction</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-blue-500">
                  ${Math.round(currentCase.roi.costSavings / 1000)}K
                </div>
                <div className="text-xs text-muted-foreground">Annual Savings</div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Before/After Metrics */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Before Metrics */}
        <Card>
          <CardHeader>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-red-500 rounded-full"></div>
              <CardTitle>Before SentinelAI</CardTitle>
            </div>
            <CardDescription>Security posture without autonomous threat detection</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <div className="flex items-center">
                  <AlertTriangle className="h-5 w-5 mr-2 text-red-500" />
                  <span>Monthly Security Incidents</span>
                </div>
                <div className="text-right">
                  <div className="text-2xl font-bold">{currentCase.before.incidents}</div>
                  <div className="text-xs text-muted-foreground">incidents/month</div>
                </div>
              </div>
              
              <div className="flex justify-between items-center">
                <div className="flex items-center">
                  <Clock className="h-5 w-5 mr-2 text-red-500" />
                  <span>Avg. Response Time</span>
                </div>
                <div className="text-right">
                  <div className="text-2xl font-bold">{currentCase.before.avgResponseTime}</div>
                  <div className="text-xs text-muted-foreground">minutes</div>
                </div>
              </div>
              
              <div className="flex justify-between items-center">
                <div className="flex items-center">
                  <Activity className="h-5 w-5 mr-2 text-red-500" />
                  <span>False Positives</span>
                </div>
                <div className="text-right">
                  <div className="text-2xl font-bold">{currentCase.before.falsePositives}%</div>
                  <div className="text-xs text-muted-foreground">of alerts</div>
                </div>
              </div>
              
              <div className="flex justify-between items-center">
                <div className="flex items-center">
                  <Users className="h-5 w-5 mr-2 text-red-500" />
                  <span>Security Staff Required</span>
                </div>
                <div className="text-right">
                  <div className="text-2xl font-bold">{currentCase.before.securityStaff}</div>
                  <div className="text-xs text-muted-foreground">FTE</div>
                </div>
              </div>
              
              <div className="flex justify-between items-center">
                <div className="flex items-center">
                  <DollarSign className="h-5 w-5 mr-2 text-red-500" />
                  <span>Annual Security Cost</span>
                </div>
                <div className="text-right">
                  <div className="text-2xl font-bold">${Math.round(currentCase.before.annualCost / 1000)}K</div>
                  <div className="text-xs text-muted-foreground">per year</div>
                </div>
              </div>
              
              <div className="flex justify-between items-center">
                <div className="flex items-center">
                  <Shield className="h-5 w-5 mr-2 text-red-500" />
                  <span>Risk Score</span>
                </div>
                <div className="text-right">
                  <div className="text-2xl font-bold">{currentCase.before.riskScore}</div>
                  <div className="text-xs text-muted-foreground">out of 100</div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* After Metrics */}
        <Card>
          <CardHeader>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-green-500 rounded-full"></div>
              <CardTitle>After SentinelAI</CardTitle>
            </div>
            <CardDescription>Enhanced security posture with AI-powered detection</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <div className="flex items-center">
                  <CheckCircle className="h-5 w-5 mr-2 text-green-500" />
                  <span>Monthly Security Incidents</span>
                </div>
                <div className="text-right">
                  <div className="text-2xl font-bold">{currentCase.after.incidents}</div>
                  <div className="text-xs text-muted-foreground">incidents/month</div>
                </div>
              </div>
              
              <div className="flex justify-between items-center">
                <div className="flex items-center">
                  <Clock className="h-5 w-5 mr-2 text-green-500" />
                  <span>Avg. Response Time</span>
                </div>
                <div className="text-right">
                  <div className="text-2xl font-bold">{currentCase.after.avgResponseTime}</div>
                  <div className="text-xs text-muted-foreground">minutes</div>
                </div>
              </div>
              
              <div className="flex justify-between items-center">
                <div className="flex items-center">
                  <Activity className="h-5 w-5 mr-2 text-green-500" />
                  <span>False Positives</span>
                </div>
                <div className="text-right">
                  <div className="text-2xl font-bold">{currentCase.after.falsePositives}%</div>
                  <div className="text-xs text-muted-foreground">of alerts</div>
                </div>
              </div>
              
              <div className="flex justify-between items-center">
                <div className="flex items-center">
                  <Users className="h-5 w-5 mr-2 text-green-500" />
                  <span>Security Staff Required</span>
                </div>
                <div className="text-right">
                  <div className="text-2xl font-bold">{currentCase.after.securityStaff}</div>
                  <div className="text-xs text-muted-foreground">FTE</div>
                </div>
              </div>
              
              <div className="flex justify-between items-center">
                <div className="flex items-center">
                  <DollarSign className="h-5 w-5 mr-2 text-green-500" />
                  <span>Annual Security Cost</span>
                </div>
                <div className="text-right">
                  <div className="text-2xl font-bold">${Math.round(currentCase.after.annualCost / 1000)}K</div>
                  <div className="text-xs text-muted-foreground">per year</div>
                </div>
              </div>
              
              <div className="flex justify-between items-center">
                <div className="flex items-center">
                  <Shield className="h-5 w-5 mr-2 text-green-500" />
                  <span>Risk Score</span>
                </div>
                <div className="text-right">
                  <div className="text-2xl font-bold">{currentCase.after.riskScore}</div>
                  <div className="text-xs text-muted-foreground">out of 100</div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* ROI Calculation */}
      <Card>
        <CardHeader>
          <CardTitle>Return on Investment (ROI)</CardTitle>
          <CardDescription>Quantifiable benefits of implementing SentinelAI</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="bg-gradient-to-br from-green-500/5 to-green-600/5 p-4 rounded-lg border border-green-500/20">
              <div className="flex items-center gap-2 mb-2">
                <DollarSign className="h-5 w-5 text-green-500" />
                <h4 className="font-semibold">Annual Savings</h4>
              </div>
              <div className="text-2xl font-bold text-green-500">
                ${Math.round(currentCase.roi.costSavings / 1000)}K
              </div>
              <div className="text-sm text-muted-foreground">
                Reduced operational costs
              </div>
            </div>
            
            <div className="bg-gradient-to-br from-blue-500/5 to-blue-600/5 p-4 rounded-lg border border-blue-500/20">
              <div className="flex items-center gap-2 mb-2">
                <TrendingUp className="h-5 w-5 text-blue-500" />
                <h4 className="font-semibold">Efficiency Gain</h4>
              </div>
              <div className="text-2xl font-bold text-blue-500">
                {currentCase.roi.efficiencyGain}%
              </div>
              <div className="text-sm text-muted-foreground">
                Improved threat response
              </div>
            </div>
            
            <div className="bg-gradient-to-br from-purple-500/5 to-purple-600/5 p-4 rounded-lg border border-purple-500/20">
              <div className="flex items-center gap-2 mb-2">
                <Clock className="h-5 w-5 text-purple-500" />
                <h4 className="font-semibold">Time Saved</h4>
              </div>
              <div className="text-2xl font-bold text-purple-500">
                {currentCase.roi.timeSaved}m
              </div>
              <div className="text-sm text-muted-foreground">
                Per incident response
              </div>
            </div>
            
            <div className="bg-gradient-to-br from-amber-500/5 to-amber-600/5 p-4 rounded-lg border border-amber-500/20">
              <div className="flex items-center gap-2 mb-2">
                <Users className="h-5 w-5 text-amber-500" />
                <h4 className="font-semibold">Staff Optimization</h4>
              </div>
              <div className="text-2xl font-bold text-amber-500">
                {currentCase.roi.staffReduction} FTE
              </div>
              <div className="text-sm text-muted-foreground">
                Reduced security team
              </div>
            </div>
          </div>
          
          <div className="mt-6 p-4 bg-gradient-to-r from-blue-500/5 to-purple-500/5 rounded-lg border border-blue-500/20">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div>
                <h4 className="font-semibold">Overall ROI</h4>
                <p className="text-sm text-muted-foreground">
                  Calculated based on cost savings, efficiency gains, and risk reduction
                </p>
              </div>
              <div className="text-center md:text-right">
                <div className="text-3xl font-bold bg-gradient-to-r from-blue-500 to-purple-500 bg-clip-text text-transparent">
                  {(currentCase.roi.costSavings / currentCase.before.annualCost * 100).toFixed(1)}%
                </div>
                <div className="text-sm text-muted-foreground">
                  Return on investment
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Implementation Timeline */}
      <Card>
        <CardHeader>
          <CardTitle>Implementation Timeline</CardTitle>
          <CardDescription>How quickly organizations see results with SentinelAI</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-6">
            <div className="flex items-center">
              <div className="flex flex-col items-center mr-4">
                <div className="w-10 h-10 rounded-full bg-blue-500 flex items-center justify-center text-white font-bold">1</div>
                <div className="h-16 w-0.5 bg-blue-200 dark:bg-blue-800 mt-2"></div>
              </div>
              <div className="pb-8">
                <h4 className="font-semibold">Week 1-2: Deployment</h4>
                <p className="text-sm text-muted-foreground">System integration and initial configuration</p>
              </div>
            </div>
            
            <div className="flex items-center">
              <div className="flex flex-col items-center mr-4">
                <div className="w-10 h-10 rounded-full bg-blue-500 flex items-center justify-center text-white font-bold">2</div>
                <div className="h-16 w-0.5 bg-blue-200 dark:bg-blue-800 mt-2"></div>
              </div>
              <div className="pb-8">
                <h4 className="font-semibold">Week 3-4: Learning Phase</h4>
                <p className="text-sm text-muted-foreground">AI models learn normal network behavior patterns</p>
              </div>
            </div>
            
            <div className="flex items-center">
              <div className="flex flex-col items-center mr-4">
                <div className="w-10 h-10 rounded-full bg-blue-500 flex items-center justify-center text-white font-bold">3</div>
                <div className="h-16 w-0.5 bg-blue-200 dark:bg-blue-800 mt-2"></div>
              </div>
              <div className="pb-8">
                <h4 className="font-semibold">Month 2: Active Protection</h4>
                <p className="text-sm text-muted-foreground">Threat detection and autonomous response begins</p>
              </div>
            </div>
            
            <div className="flex items-center">
              <div className="flex flex-col items-center mr-4">
                <div className="w-10 h-10 rounded-full bg-green-500 flex items-center justify-center text-white font-bold">4</div>
              </div>
              <div>
                <h4 className="font-semibold">Month 3: Measurable Results</h4>
                <p className="text-sm text-muted-foreground">Significant reduction in incidents and response time</p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Testimonial */}
      <Card className="bg-gradient-to-br from-blue-500/10 to-purple-500/10 border-blue-500/20">
        <CardContent className="p-6">
          <div className="flex flex-col md:flex-row gap-6">
            <div className="flex-shrink-0">
              <div className="bg-gradient-to-br from-blue-500 to-purple-500 w-16 h-16 rounded-full flex items-center justify-center text-white font-bold text-xl">
                JD
              </div>
            </div>
            <div>
              <div className="flex items-center gap-2 mb-2">
                <div className="flex">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-current text-yellow-400" />
                  ))}
                </div>
                <span className="text-sm font-medium">5.0</span>
              </div>
              <p className="text-lg italic">
                "Implementing SentinelAI transformed our security operations. We reduced incidents by 80% and our team can now focus on strategic initiatives instead of chasing alerts."
              </p>
              <p className="mt-4 font-semibold">- Jane Doe, CISO</p>
              <p className="text-sm text-muted-foreground">{currentCase.name}</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default CaseStudySection;