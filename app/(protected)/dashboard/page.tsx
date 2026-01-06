"use client"
import { TrendingDown, TrendingUp, AlertTriangle, Shield, ChevronRight } from "lucide-react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { getRiskMetrics, getRecentActivity, getRiskTrendData, getThreatCategoryData } from "@/lib/mock-data"
import { cn } from "@/lib/utils"
import { Bar, BarChart, CartesianGrid, XAxis, YAxis, Pie, PieChart, Cell } from "recharts"
import {
  type ChartConfig,
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  ChartLegend,
  ChartLegendContent,
} from "@/components/ui/chart"
import { AutonomousSimulator } from "@/components/autonomous-simulator"
import { ExecutiveBriefGenerator } from "@/components/executive-brief-generator"
import CaseStudySection from "@/components/case-study-section"
import ThreatIntelligenceDashboard from "@/components/threat-intelligence-dashboard"
import ComplianceReporting from "@/components/compliance-reporting"

const riskTrendConfig = {
  critical: {
    label: "Critical",
    color: "hsl(var(--chart-3))",
  },
  high: {
    label: "High",
    color: "hsl(var(--chart-2))",
  },
  medium: {
    label: "Medium",
    color: "hsl(var(--chart-1))",
  },
  low: {
    label: "Low",
    color: "hsl(var(--chart-4))",
  },
} satisfies ChartConfig

const categoryConfig = {
  value: {
    label: "Threat Count",
  },
  "Data Exfiltration": {
    label: "Data Exfiltration",
    color: "hsl(var(--chart-1))",
  },
  Phishing: {
    label: "Phishing",
    color: "hsl(var(--chart-2))",
  },
  "Credential Abuse": {
    label: "Credential Abuse",
    color: "hsl(var(--chart-3))",
  },
  "Privilege Escalation": {
    label: "Privilege Escalation",
    color: "hsl(var(--chart-4))",
  },
} satisfies ChartConfig

export default function DashboardPage() {
  const metrics = getRiskMetrics()
  const activities = getRecentActivity()
  const riskTrendData = getRiskTrendData()
  const threatCategoryData = getThreatCategoryData()

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="space-y-2">
        <div className="flex items-center gap-4">
          <div className="relative">
            <div className="absolute inset-0 bg-primary/20 blur-xl rounded-full -z-10"></div>
            <h1 className="text-4xl font-bold tracking-tight relative">SentinelAI Dashboard</h1>
          </div>
          <div className="flex items-center gap-2 ml-auto">
            <div className="h-2 w-2 rounded-full bg-success animate-pulse"></div>
            <span className="text-sm text-success font-medium">System Active</span>
          </div>
        </div>
        <p className="text-lg text-muted-foreground max-w-2xl">Real-time threat detection and risk analysis powered by AI</p>
      </div>

      {/* Startup Branding Banner */}
      <div className="bg-gradient-to-r from-blue-500/10 to-purple-500/10 border border-blue-500/20 rounded-xl p-6">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <h2 className="text-2xl font-bold text-foreground">Proven Results</h2>
            <p className="text-muted-foreground mt-1">See how organizations like yours have transformed their security posture</p>
          </div>
          <div className="flex flex-wrap gap-4">
            <div className="text-center">
              <div className="text-3xl font-bold text-blue-500">85%</div>
              <div className="text-sm text-muted-foreground">Avg. Threat Reduction</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-green-500">78%</div>
              <div className="text-sm text-muted-foreground">False Positive Reduction</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-purple-500">$2.1M</div>
              <div className="text-sm text-muted-foreground">Avg. Annual Savings</div>
            </div>
          </div>
        </div>
      </div>

      {/* Metrics Grid */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        {metrics.map((metric) => {
          const Icon = metric.trend === "down" ? TrendingDown : TrendingUp
          const trendColor =
            metric.label === "Critical Threats" || metric.label === "High Risk Users"
              ? metric.trend === "down"
                ? "text-success"
                : "text-destructive"
              : metric.trend === "up"
                ? "text-success"
                : "text-destructive"

          return (
            <Card key={metric.label} className="group hover:shadow-lg transition-all duration-300 border-0 bg-gradient-to-b from-card to-card/80 shadow-sm">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-3">
                <div>
                  <CardTitle className="text-sm font-medium text-muted-foreground/80 group-hover:text-muted-foreground">
                    {metric.label}
                  </CardTitle>
                  <CardContent className="p-0 mt-2">
                    <div className="text-3xl font-bold tracking-tight">{metric.value}</div>
                    <div className={cn("flex items-center text-xs mt-1.5", trendColor)}>
                      <Icon className="mr-1 h-3.5 w-3.5" />
                      <span className="text-xs">{Math.abs(metric.change)}% from last week</span>
                    </div>
                  </CardContent>
                </div>
                <div className="p-2 rounded-lg bg-primary/10 text-primary group-hover:bg-primary/20 transition-colors">
                  <Shield className="h-5 w-5" />
                </div>
              </CardHeader>
            </Card>
          )
        })}
      </div>

      {/* Advanced Features Row */}
      <div className="grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <AutonomousSimulator />
        </div>
        <div>
          <ExecutiveBriefGenerator />
        </div>
      </div>

      {/* Charts Row */}
      <div className="grid gap-6 md:grid-cols-2">
        {/* Risk Trend Chart */}
        <Card className="border-0 bg-gradient-to-b from-card to-card/80 shadow-sm">
          <CardHeader>
            <CardTitle className="text-lg font-semibold">Risk Trend Analysis</CardTitle>
            <CardDescription className="text-sm">Threat severity distribution over time</CardDescription>
          </CardHeader>
          <CardContent>
            <ChartContainer config={riskTrendConfig} className="h-[300px] w-full">
              <BarChart data={riskTrendData}>
                <CartesianGrid vertical={false} strokeDasharray="3 3" />
                <XAxis dataKey="date" tickLine={false} tickMargin={10} axisLine={false} />
                <YAxis tickLine={false} axisLine={false} />
                <ChartTooltip content={<ChartTooltipContent />} />
                <ChartLegend content={<ChartLegendContent />} />
                <Bar dataKey="critical" fill="var(--color-critical)" radius={4} stackId="stack" />
                <Bar dataKey="high" fill="var(--color-high)" radius={4} stackId="stack" />
                <Bar dataKey="medium" fill="var(--color-medium)" radius={4} stackId="stack" />
                <Bar dataKey="low" fill="var(--color-low)" radius={4} stackId="stack" />
              </BarChart>
            </ChartContainer>
          </CardContent>
        </Card>

        {/* Threat Category Chart */}
        <Card className="border-0 bg-gradient-to-b from-card to-card/80 shadow-sm">
          <CardHeader>
            <CardTitle className="text-lg font-semibold">Threat Categories</CardTitle>
            <CardDescription className="text-sm">Distribution of detected threats this month</CardDescription>
          </CardHeader>
          <CardContent>
            <ChartContainer config={categoryConfig} className="h-[300px] w-full">
              <PieChart>
                <ChartTooltip content={<ChartTooltipContent nameKey="category" />} />
                <Pie
                  data={threatCategoryData}
                  dataKey="value"
                  nameKey="category"
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={100}
                  paddingAngle={2}
                >
                  {threatCategoryData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.fill} />
                  ))}
                </Pie>
              </PieChart>
            </ChartContainer>
          </CardContent>
        </Card>
      </div>

      {/* Recent Activity */}
      <Card className="border-0 bg-gradient-to-b from-card to-card/80 shadow-sm">
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="text-lg font-semibold">Recent Threat Activity</CardTitle>
              <CardDescription className="text-sm">Real-time detection feed from AI monitoring</CardDescription>
            </div>
            <Button variant="ghost" size="sm" className="gap-1.5">
              View All
              <ChevronRight className="ml-1 h-4 w-4" />
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {activities.map((activity) => (
              <div
                key={activity.id}
                className="flex items-start gap-4 rounded-xl p-4 transition-all duration-200 hover:bg-accent/30 hover:shadow-sm border border-border/30 hover:border-border/50"
              >
                <div
                  className={cn(
                    "flex items-center justify-center w-11 h-11 rounded-xl shrink-0 transition-colors",
                    activity.riskLevel === "critical" && "bg-destructive/10 text-destructive",
                    activity.riskLevel === "high" && "bg-warning/10 text-warning",
                    activity.riskLevel === "medium" && "bg-primary/10 text-primary",
                    activity.riskLevel === "low" && "bg-success/10 text-success",
                  )}
                >
                  <AlertTriangle
                    className={cn(
                      "w-5 h-5",
                      activity.riskLevel === "critical" && "text-destructive",
                      activity.riskLevel === "high" && "text-warning",
                      activity.riskLevel === "medium" && "text-primary",
                      activity.riskLevel === "low" && "text-success",
                    )}
                  />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex-1 min-w-0">
                      <p className="font-semibold text-base truncate leading-tight">{activity.action}</p>
                      <p className="text-sm text-muted-foreground/80 truncate mt-0.5">{activity.user}</p>
                    </div>
                    <Badge
                      variant={
                        activity.riskLevel === "critical" || activity.riskLevel === "high" ? "destructive" : "secondary"
                      }
                      className="capitalize shrink-0 text-xs px-2.5 py-0.5 font-medium"
                    >
                      {activity.riskLevel}
                    </Badge>
                  </div>
                  <p className="text-sm text-muted-foreground mt-2.5 line-clamp-2 leading-relaxed">{activity.details}</p>
                  <div className="flex items-center gap-2 mt-2.5">
                    <p className="text-xs text-muted-foreground/70">{activity.timestamp}</p>
                    <div className="h-1 w-1 rounded-full bg-muted-foreground/30"></div>
                    <span className="text-xs text-success font-medium">AI Verified</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Advanced Security Features */}
      <div className="grid gap-6 md:grid-cols-2">
        <div>
          <ThreatIntelligenceDashboard />
        </div>
        <div>
          <ComplianceReporting />
        </div>
      </div>

      {/* Case Study Section */}
      <div className="mt-12">
        <CaseStudySection />
      </div>
    </div>
  )
}
