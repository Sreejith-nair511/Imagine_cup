// Mock data services for SentinelAI

export interface ThreatActivity {
  id: string
  user: string
  action: string
  riskLevel: "critical" | "high" | "medium" | "low"
  timestamp: string
  details: string
}

export interface RiskMetric {
  label: string
  value: number
  change: number
  trend: "up" | "down" | "stable"
}

export interface Incident {
  id: string
  title: string
  description: string
  severity: "critical" | "high" | "medium" | "low"
  status: "active" | "investigating" | "resolved" | "false-positive"
  assignee: string | null
  affectedUsers: string[]
  detectedAt: string
  resolvedAt: string | null
  tags: string[]
  aiConfidence: number
}

export interface RiskProfile {
  id: string
  userName: string
  email: string
  department: string
  riskScore: number
  riskLevel: "critical" | "high" | "medium" | "low"
  anomalyCount: number
  lastActivity: string
  behaviorTrends: {
    dataAccess: number
    loginPatterns: number
    emailActivity: number
    fileTransfer: number
  }
  flags: string[]
}

// XAI Data Interfaces
export interface XAIExplanation {
  incidentId: string
  confidenceScore: number
  signals: {
    name: string
    weight: number
    status: "positive" | "negative" | "neutral"
  }[]
  reasoning: string
  actionChosen: string
  feedbackReceived?: "correct" | "incorrect"
}

export interface SimulationStep {
  id: string
  timestamp: string
  action: string
  riskScoreBefore: number
  riskScoreAfter: number
  status: "completed" | "projected"
}

export interface ZeroTrustPillar {
  id: "identity" | "device" | "behavior" | "context"
  name: string
  status: "verified" | "limited" | "blocked"
  score: number
  details: string[]
}

export interface KillChainNode {
  id: string
  phase: "phishing" | "manipulation" | "exposure" | "escalation" | "risk"
  title: string
  description: string
  status: "intercepted" | "detected" | "bypassed"
  timestamp: string
}

export interface HumanRiskTwin {
  userId: string
  userName: string
  radarData: {
    subject: string
    actual: number
    baseline: number
  }[]
  heatmap: { day: string; hour: number; value: number }[]
  predictionTrend: { date: string; score: number }[]
}

// Simulation Data Interfaces
export interface SimulationData {
  id: string
  name: string
  description: string
  riskScoreBefore: number
  riskScoreAfter: number
  timeline: {
    event: string
    time: string
    impact: "high" | "medium" | "low"
    type: "threat" | "action"
  }[]
}

// New Interfaces for Advanced Features
export interface SimulationScenario {
  id: string
  name: string
  description: string
  actions: {
    type: "require-mfa" | "restrict-access" | "silent-monitoring"
    label: string
    description: string
  }[]
}

export interface ExecutiveBrief {
  period: string
  topRisks: {
    title: string
    severity: "critical" | "high" | "medium"
    count: number
    trend: number
  }[]
  autonomousActions: {
    action: string
    count: number
    successRate: number
  }[]
  incidentsPrevented: {
    category: string
    count: number
    potentialImpact: string
  }[]
  keyMetrics: {
    totalThreatsDetected: number
    avgResponseTime: string
    falsePositiveRate: number
    aiAccuracy: number
  }
}

export interface LearningTimelineEvent {
  id: string
  date: string
  event: string
  accuracyBefore: number
  accuracyAfter: number
  feedbackCount: number
}

export interface AnalystFeedback {
  id: string
  incidentId: string
  analyst: string
  feedback: "correct" | "incorrect" | "needs-adjustment"
  comment: string
  timestamp: string
  impactedModels: string[]
}

// Risk Overview Metrics
export function getRiskMetrics(): RiskMetric[] {
  return [
    { label: "Critical Threats", value: 7, change: -12, trend: "down" },
    { label: "High Risk Users", value: 23, change: 5, trend: "up" },
    { label: "Active Incidents", value: 15, change: -3, trend: "down" },
    { label: "Avg Risk Score", value: 62, change: 2, trend: "up" },
  ]
}

// Recent Activity Feed
export function getRecentActivity(): ThreatActivity[] {
  return [
    {
      id: "1",
      user: "sarah.chen@company.com",
      action: "Unusual data exfiltration detected",
      riskLevel: "critical",
      timestamp: "2 minutes ago",
      details: "Large file transfer to external cloud storage",
    },
    {
      id: "2",
      user: "michael.torres@company.com",
      action: "Multiple failed login attempts",
      riskLevel: "high",
      timestamp: "15 minutes ago",
      details: "5 failed attempts from unfamiliar location",
    },
    {
      id: "3",
      user: "david.kim@company.com",
      action: "After-hours database access",
      riskLevel: "medium",
      timestamp: "1 hour ago",
      details: "Accessed sensitive customer records at 2:34 AM",
    },
    {
      id: "4",
      user: "jennifer.lopez@company.com",
      action: "Suspicious email forwarding rule",
      riskLevel: "high",
      timestamp: "2 hours ago",
      details: "Auto-forward rule created to external domain",
    },
    {
      id: "5",
      user: "robert.wilson@company.com",
      action: "Privilege escalation attempt",
      riskLevel: "critical",
      timestamp: "3 hours ago",
      details: "Unauthorized admin role assignment request",
    },
  ]
}

// Chart Data
export function getRiskTrendData() {
  return [
    { date: "Jan", critical: 12, high: 28, medium: 45, low: 15 },
    { date: "Feb", critical: 10, high: 32, medium: 42, low: 16 },
    { date: "Mar", critical: 8, high: 30, medium: 48, low: 14 },
    { date: "Apr", critical: 11, high: 35, medium: 40, low: 14 },
    { date: "May", critical: 9, high: 29, medium: 46, low: 16 },
    { date: "Jun", critical: 7, high: 26, medium: 50, low: 17 },
  ]
}

export function getThreatCategoryData() {
  return [
    { category: "Data Exfiltration", value: 32, fill: "var(--chart-1)" },
    { category: "Phishing", value: 28, fill: "var(--chart-2)" },
    { category: "Credential Abuse", value: 24, fill: "var(--chart-3)" },
    { category: "Privilege Escalation", value: 16, fill: "var(--chart-4)" },
  ]
}

// Incidents
export function getIncidents(): Incident[] {
  return [
    {
      id: "INC-2024-001",
      title: "Suspicious Data Exfiltration - Sarah Chen",
      description:
        "Multiple large file transfers to unauthorized cloud storage detected. User downloaded 15GB of sensitive customer data and uploaded to personal Dropbox account.",
      severity: "critical",
      status: "investigating",
      assignee: "Security Team Alpha",
      affectedUsers: ["sarah.chen@company.com"],
      detectedAt: "2024-01-15T14:32:00Z",
      resolvedAt: null,
      tags: ["data-loss", "insider-threat", "exfiltration"],
      aiConfidence: 95,
    },
    {
      id: "INC-2024-002",
      title: "Phishing Campaign Targeting Finance",
      description:
        "Coordinated spear-phishing attack detected targeting finance department. 12 employees received emails impersonating CEO requesting wire transfers.",
      severity: "high",
      status: "active",
      assignee: "Security Team Bravo",
      affectedUsers: ["michael.torres@company.com", "jennifer.lopez@company.com", "david.kim@company.com"],
      detectedAt: "2024-01-15T09:15:00Z",
      resolvedAt: null,
      tags: ["phishing", "social-engineering", "finance"],
      aiConfidence: 88,
    },
    {
      id: "INC-2024-003",
      title: "Unauthorized Database Access",
      description: "Employee accessed production database outside normal working hours without approval.",
      severity: "medium",
      status: "resolved",
      assignee: "Security Team Charlie",
      affectedUsers: ["robert.wilson@company.com"],
      detectedAt: "2024-01-14T23:45:00Z",
      resolvedAt: "2024-01-15T08:30:00Z",
      tags: ["unauthorized-access", "database"],
      aiConfidence: 76,
    },
  ]
}

// Risk Profiles
export function getRiskProfiles(): RiskProfile[] {
  return [
    {
      id: "1",
      userName: "Sarah Chen",
      email: "sarah.chen@company.com",
      department: "Engineering",
      riskScore: 92,
      riskLevel: "critical",
      anomalyCount: 8,
      lastActivity: "2 minutes ago",
      behaviorTrends: {
        dataAccess: 95,
        loginPatterns: 78,
        emailActivity: 85,
        fileTransfer: 98,
      },
      flags: ["data-exfiltration", "unusual-hours", "external-sharing"],
    },
    {
      id: "2",
      userName: "Michael Torres",
      email: "michael.torres@company.com",
      department: "Finance",
      riskScore: 78,
      riskLevel: "high",
      anomalyCount: 5,
      lastActivity: "15 minutes ago",
      behaviorTrends: {
        dataAccess: 65,
        loginPatterns: 89,
        emailActivity: 72,
        fileTransfer: 45,
      },
      flags: ["failed-logins", "geo-anomaly"],
    },
    {
      id: "3",
      userName: "David Kim",
      email: "david.kim@company.com",
      department: "IT Operations",
      riskScore: 65,
      riskLevel: "medium",
      anomalyCount: 3,
      lastActivity: "1 hour ago",
      behaviorTrends: {
        dataAccess: 72,
        loginPatterns: 55,
        emailActivity: 60,
        fileTransfer: 58,
      },
      flags: ["after-hours-access"],
    },
  ]
}

// XAI Data Functions
export function getXAIExplanation(incidentId: string): XAIExplanation {
  return {
    incidentId,
    confidenceScore: 94.2,
    signals: [
      { name: "Geolocation Anomaly", weight: 35, status: "negative" },
      { name: "File Type Entropy", weight: 25, status: "negative" },
      { name: "Access Pattern Match", weight: 20, status: "positive" },
      { name: "MFA Consistency", weight: 20, status: "neutral" },
    ],
    reasoning:
      "The model identified a critical risk due to high-entropy file uploads originating from a non-standard VPN exit node, combined with access to sensitive HR repositories not typical for this user's role profile.",
    actionChosen: "Restricted Access & Forced MFA Refresh",
  }
}

// Zero Trust Pillars Functions
export function getZeroTrustPillars(): ZeroTrustPillar[] {
  return [
    {
      id: "identity",
      name: "Identity",
      status: "verified",
      score: 98,
      details: ["FIDO2 Hardware Key active", "MFA verified 12m ago", "Session risk: Low"],
    },
    {
      id: "device",
      name: "Device",
      status: "verified",
      score: 95,
      details: ["Compliance: Healthy", "OS Patch: Current", "EDR Active"],
    },
    {
      id: "behavior",
      name: "Behavior",
      status: "limited",
      score: 62,
      details: ["Unusual access frequency", "Anomalous file download volume"],
    },
    {
      id: "context",
      name: "Context",
      status: "blocked",
      score: 15,
      details: ["Unknown IP Range", "Unfamiliar ISP", "VPN detected"],
    },
  ]
}

// Kill-Chain Data Functions
export function getKillChainNodes(): KillChainNode[] {
  return [
    {
      id: "1",
      phase: "phishing",
      title: "Spear-Phishing Link",
      description: "Malicious payload detected in Outlook",
      status: "intercepted",
      timestamp: "09:42 AM",
    },
    {
      id: "2",
      phase: "manipulation",
      title: "Psychological Trigger",
      description: "Urgent wire-transfer request mimicry",
      status: "detected",
      timestamp: "09:44 AM",
    },
    {
      id: "3",
      phase: "exposure",
      title: "Credential Exposure",
      description: "OAUTH token theft attempt blocked",
      status: "intercepted",
      timestamp: "09:45 AM",
    },
    {
      id: "4",
      phase: "escalation",
      title: "Privilege Escalation",
      description: "Admin account access requested",
      status: "bypassed",
      timestamp: "09:47 AM",
    },
    {
      id: "5",
      phase: "risk",
      title: "Data Risk",
      description: "Exfiltration of finance DB attempted",
      status: "intercepted",
      timestamp: "09:50 AM",
    },
  ]
}

// Human Risk Twin Functions
export function getHumanRiskTwin(userId: string): HumanRiskTwin {
  return {
    userId,
    userName: "Sarah Chen",
    radarData: [
      { subject: "Data Access", actual: 120, baseline: 100 },
      { subject: "Login Speed", actual: 150, baseline: 110 },
      { subject: "Email Volume", actual: 86, baseline: 130 },
      { subject: "External Sharing", actual: 99, baseline: 100 },
      { subject: "System Command", actual: 85, baseline: 90 },
      { subject: "After Hours", actual: 65, baseline: 85 },
    ],
    heatmap: Array.from({ length: 24 }, (_, i) => ({ day: "Mon", hour: i, value: Math.floor(Math.random() * 100) })),
    predictionTrend: [
      { date: "Day 1", score: 45 },
      { date: "Day 2", score: 52 },
      { date: "Day 3", score: 48 },
      { date: "Day 4", score: 61 },
      { date: "Day 5", score: 55 },
      { date: "Day 6", score: 67 },
      { date: "Day 7", score: 72 },
    ],
  }
}

// Simulation Data Functions
export function getSimulationData(): SimulationData[] {
  return [
    {
      id: "SIM-001",
      name: "Autonomous Lockdown Simulation",
      description: "Projected impact of immediate access restriction on Sarah Chen's profile.",
      riskScoreBefore: 92,
      riskScoreAfter: 24,
      timeline: [
        { event: "Anomalous Login Pattern Detected", time: "14:02", impact: "high", type: "threat" },
        { event: "Sensitive Data Access Attempted", time: "14:05", impact: "high", type: "threat" },
        { event: "AI Intervention: Credential Suspension", time: "14:06", impact: "high", type: "action" },
        { event: "MFA Challenge Issued (Failed)", time: "14:07", impact: "medium", type: "threat" },
        { event: "Device Isolation Complete", time: "14:10", impact: "high", type: "action" },
      ],
    },
  ]
}

// New Data Functions for Advanced Features
export function getSimulationScenarios(): SimulationScenario[] {
  return [
    {
      id: "sim-1",
      name: "High Risk User Detection",
      description: "User Sarah Chen shows unusual data exfiltration patterns",
      actions: [
        {
          type: "require-mfa",
          label: "Require MFA",
          description: "Force multi-factor authentication for next login attempt",
        },
        {
          type: "restrict-access",
          label: "Restrict Access",
          description: "Temporarily limit access to sensitive data repositories",
        },
        {
          type: "silent-monitoring",
          label: "Silent Monitoring",
          description: "Increase monitoring without alerting the user",
        },
      ],
    },
  ]
}

export function getSimulationTimeline(actionType: string): SimulationStep[] {
  const baseRisk = 78
  const actionImpact = actionType === "require-mfa" ? -15 : actionType === "restrict-access" ? -35 : -8

  return [
    {
      id: "1",
      timestamp: "T-0:00",
      action: "Threat detected",
      riskScoreBefore: baseRisk,
      riskScoreAfter: baseRisk,
      status: "completed",
    },
    {
      id: "2",
      timestamp: "T+0:02",
      action: "AI analysis completed",
      riskScoreBefore: baseRisk,
      riskScoreAfter: baseRisk,
      status: "completed",
    },
    {
      id: "3",
      timestamp: "T+0:05",
      action: `Action applied: ${actionType}`,
      riskScoreBefore: baseRisk,
      riskScoreAfter: Math.max(baseRisk + actionImpact, 20),
      status: "completed",
    },
    {
      id: "4",
      timestamp: "T+0:15",
      action: "Risk mitigation in progress",
      riskScoreBefore: Math.max(baseRisk + actionImpact, 20),
      riskScoreAfter: Math.max(baseRisk + actionImpact - 10, 15),
      status: "projected",
    },
  ]
}

export function getExecutiveBrief(): ExecutiveBrief {
  return {
    period: "Last 7 Days",
    topRisks: [
      { title: "Data Exfiltration Attempts", severity: "critical", count: 12, trend: -15 },
      { title: "Phishing Campaigns", severity: "high", count: 28, trend: 8 },
      { title: "Unauthorized Access", severity: "medium", count: 45, trend: -3 },
    ],
    autonomousActions: [
      { action: "MFA Enforcement", count: 23, successRate: 96 },
      { action: "Access Restrictions", count: 15, successRate: 100 },
      { action: "Session Terminations", count: 8, successRate: 100 },
    ],
    incidentsPrevented: [
      { category: "Data Loss", count: 7, potentialImpact: "$2.3M in potential damages" },
      { category: "Credential Theft", count: 18, potentialImpact: "42 user accounts protected" },
      { category: "Malware Infection", count: 5, potentialImpact: "Enterprise network secured" },
    ],
    keyMetrics: {
      totalThreatsDetected: 156,
      avgResponseTime: "2.3 seconds",
      falsePositiveRate: 3.2,
      aiAccuracy: 94.7,
    },
  }
}

export function getLearningTimeline(): LearningTimelineEvent[] {
  return [
    {
      id: "1",
      date: "Jan 2024",
      event: "Initial model deployment",
      accuracyBefore: 0,
      accuracyAfter: 78.5,
      feedbackCount: 0,
    },
    {
      id: "2",
      date: "Feb 2024",
      event: "First analyst feedback integration",
      accuracyBefore: 78.5,
      accuracyAfter: 82.3,
      feedbackCount: 124,
    },
    {
      id: "3",
      date: "Mar 2024",
      event: "Phishing detection refinement",
      accuracyBefore: 82.3,
      accuracyAfter: 86.7,
      feedbackCount: 203,
    },
    {
      id: "4",
      date: "Apr 2024",
      event: "Behavioral pattern enhancement",
      accuracyBefore: 86.7,
      accuracyAfter: 89.4,
      feedbackCount: 287,
    },
    {
      id: "5",
      date: "May 2024",
      event: "Multi-signal correlation update",
      accuracyBefore: 89.4,
      accuracyAfter: 91.8,
      feedbackCount: 356,
    },
    {
      id: "6",
      date: "Jun 2024",
      event: "Current performance",
      accuracyBefore: 91.8,
      accuracyAfter: 94.7,
      feedbackCount: 428,
    },
  ]
}

export function getAnalystFeedback(): AnalystFeedback[] {
  return [
    {
      id: "fb-1",
      incidentId: "INC-2024-001",
      analyst: "Alex Rivera",
      feedback: "correct",
      comment: "Excellent detection. The geolocation anomaly was the key signal.",
      timestamp: "2024-01-15T10:23:00Z",
      impactedModels: ["GeoAnomaly-v2", "DataAccess-v3"],
    },
    {
      id: "fb-2",
      incidentId: "INC-2024-002",
      analyst: "Jordan Lee",
      feedback: "needs-adjustment",
      comment: "True positive, but confidence score was too low. Increase email pattern weight.",
      timestamp: "2024-01-15T14:45:00Z",
      impactedModels: ["EmailAnalysis-v4", "SocialEng-v2"],
    },
    {
      id: "fb-3",
      incidentId: "INC-2024-003",
      analyst: "Sam Patel",
      feedback: "incorrect",
      comment: "False positive. This was legitimate after-hours maintenance. Update context model.",
      timestamp: "2024-01-14T09:12:00Z",
      impactedModels: ["ContextAware-v1", "TimePattern-v2"],
    },
  ]
}
