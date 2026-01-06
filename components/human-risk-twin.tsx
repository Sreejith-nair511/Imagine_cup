"use client"

import * as React from "react"
import { Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, ResponsiveContainer, Tooltip, Cell } from "recharts"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { TrendingUp, TrendingDown, AlertTriangle, Shield } from "lucide-react"
import { getHumanRiskTwin } from "@/lib/mock-data"
import { cn } from "@/lib/utils"

interface HumanRiskTwinProps {
  userId: string
  className?: string
}

export function HumanRiskTwin({ userId, className }: HumanRiskTwinProps) {
  const riskTwin = getHumanRiskTwin(userId)
  const [activeTab, setActiveTab] = React.useState<"radar" | "heatmap" | "trend">("radar")

  // Prepare radar chart data
  const radarData = riskTwin.radarData.map(item => ({
    subject: item.subject,
    actual: item.actual,
    baseline: item.baseline,
    deviation: Math.abs(item.actual - item.baseline),
    status: item.actual > item.baseline ? "high" : item.actual < item.baseline ? "low" : "normal"
  }))

  // Prepare heatmap data
  const hours = Array.from({ length: 24 }, (_, i) => i)
  const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"]
  const heatmapData: number[][] = []
  
  // Group heatmap data by day
  for (let d = 0; d < days.length; d++) {
    const dayData = []
    for (let h = 0; h < 24; h++) {
      const entry = riskTwin.heatmap.find(item => item.day === days[d] && item.hour === h)
      dayData.push(entry ? entry.value : 0)
    }
    heatmapData.push(dayData)
  }

  // Custom heatmap cell component
  const HeatmapCell = ({ value }: { value: number }) => {
    const intensity = value / 100
    let bgColor = 'bg-muted/30'
    
    if (intensity > 0.8) bgColor = 'bg-destructive/80'
    else if (intensity > 0.6) bgColor = 'bg-destructive/60'
    else if (intensity > 0.4) bgColor = 'bg-warning/60'
    else if (intensity > 0.2) bgColor = 'bg-primary/40'
    
    return (
      <div className={cn(bgColor, "w-5 h-5 border border-border/30 rounded-sm flex items-center justify-center text-[6px]")}>
        {value > 50 ? "●" : value > 20 ? "○" : ""}
      </div>
    )
  }

  return (
    <Card className={cn("overflow-hidden border-primary/20 bg-card/50 backdrop-blur-sm", className)}>
      <CardHeader className="border-b border-border/50 bg-muted/30">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-primary/10">
              <Shield className="w-4 h-4 text-primary" />
            </div>
            <CardTitle className="text-lg">Human Risk Digital Twin</CardTitle>
          </div>
          <Badge variant="outline" className="bg-primary/10 text-primary border-primary/20">
            Predictive Model (Simulated)
          </Badge>
        </div>
        <CardDescription>Behavioral analysis and predictive risk modeling</CardDescription>
      </CardHeader>
      <CardContent className="pt-6 space-y-6">
        {/* Tabs */}
        <div className="flex border-b border-border">
          <button
            className={cn(
              "px-4 py-2 text-sm font-medium border-b-2 transition-colors",
              activeTab === "radar"
                ? "border-primary text-primary"
                : "border-transparent text-muted-foreground hover:text-foreground"
            )}
            onClick={() => setActiveTab("radar")}
          >
            Behavioral Radar
          </button>
          <button
            className={cn(
              "px-4 py-2 text-sm font-medium border-b-2 transition-colors",
              activeTab === "heatmap"
                ? "border-primary text-primary"
                : "border-transparent text-muted-foreground hover:text-foreground"
            )}
            onClick={() => setActiveTab("heatmap")}
          >
            Activity Heatmap
          </button>
          <button
            className={cn(
              "px-4 py-2 text-sm font-medium border-b-2 transition-colors",
              activeTab === "trend"
                ? "border-primary text-primary"
                : "border-transparent text-muted-foreground hover:text-foreground"
            )}
            onClick={() => setActiveTab("trend")}
          >
            Risk Trend
          </button>
        </div>

        {/* Tab Content */}
        {activeTab === "radar" && (
          <div className="space-y-4">
            <div className="h-[300px]">
              <ResponsiveContainer width="100%" height="100%">
                <RadarChart cx="50%" cy="50%" outerRadius="80%" data={radarData}>
                  <PolarGrid />
                  <PolarAngleAxis dataKey="subject" />
                  <PolarRadiusAxis domain={[0, 150]} />
                  <Radar
                    name="Actual"
                    dataKey="actual"
                    stroke="hsl(var(--primary))"
                    fill="hsl(var(--primary))"
                    fillOpacity={0.2}
                    strokeWidth={2}
                  />
                  <Radar
                    name="Baseline"
                    dataKey="baseline"
                    stroke="hsl(var(--muted-foreground))"
                    fill="hsl(var(--muted-foreground))"
                    fillOpacity={0.1}
                    strokeDasharray="3 3"
                    strokeWidth={2}
                  />
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: "hsl(var(--card))", 
                      border: "1px solid hsl(var(--border))",
                      borderRadius: "8px"
                    }}
                    formatter={(value: number, name: string) => [
                      value,
                      name === "actual" ? "Actual Behavior" : "Baseline Behavior"
                    ]}
                  />
                </RadarChart>
              </ResponsiveContainer>
            </div>
            
            <div className="space-y-3">
              <h4 className="font-semibold text-sm">Behavioral Deviation Analysis</h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {radarData.map((item, index) => (
                  <div key={index} className="flex items-center justify-between p-3 rounded-lg bg-muted/30 border border-border/50">
                    <div className="flex items-center gap-2">
                      <div className={cn(
                        "w-2 h-2 rounded-full",
                        item.status === "high" ? "bg-destructive" : 
                        item.status === "low" ? "bg-success" : "bg-muted-foreground"
                      )} />
                      <span className="text-sm font-medium">{item.subject}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-mono">
                        {item.actual} vs {item.baseline}
                      </span>
                      <Badge variant="outline" className={cn(
                        "text-xs",
                        item.status === "high" ? "text-destructive border-destructive/30" : 
                        item.status === "low" ? "text-success border-success/30" : "text-muted-foreground border-border/30"
                      )}>
                        {item.deviation > 0 ? "+" : ""}{item.deviation}%
                      </Badge>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {activeTab === "heatmap" && (
          <div className="space-y-4">
            <div className="text-sm text-muted-foreground">
              Activity intensity by time of day (darker = more activity)
            </div>
            <div className="overflow-auto max-w-full">
              <div className="min-w-max">
                {/* Header row */}
                <div className="flex mb-1">
                  <div className="w-12 h-5" /> {/* Empty corner */}
                  {hours.map(hour => (
                    <div key={hour} className="w-5 h-5 flex items-center justify-center text-[8px]">
                      {hour}
                    </div>
                  ))}
                </div>
                
                {/* Data rows */}
                {days.map((day, dayIndex) => (
                  <div key={day} className="flex mb-1">
                    <div className="w-12 h-5 flex items-center justify-center text-[8px] font-medium">
                      {day}
                    </div>
                    {hours.map(hour => (
                      <HeatmapCell key={`${dayIndex}-${hour}`} value={heatmapData[dayIndex][hour]} />
                    ))}
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {activeTab === "trend" && (
          <div className="space-y-4">
            <div className="text-sm text-muted-foreground">
              Predictive risk trend over time
            </div>
            <div className="h-[200px]">
              <ResponsiveContainer width="100%" height="100%">
                <RadarChart cx="50%" cy="50%" outerRadius="80%" data={riskTwin.predictionTrend}>
                  <PolarGrid />
                  <PolarAngleAxis dataKey="date" />
                  <PolarRadiusAxis domain={[0, 100]} />
                  <Radar
                    name="Predicted Risk"
                    dataKey="score"
                    stroke="hsl(var(--destructive))"
                    fill="hsl(var(--destructive))"
                    fillOpacity={0.2}
                    strokeWidth={2}
                  />
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: "hsl(var(--card))", 
                      border: "1px solid hsl(var(--border))",
                      borderRadius: "8px"
                    }}
                  />
                </RadarChart>
              </ResponsiveContainer>
            </div>
            <div className="space-y-3">
              <h4 className="font-semibold text-sm">Risk Projection</h4>
              <div className="flex items-center justify-between p-3 rounded-lg bg-destructive/10 border border-destructive/20">
                <div>
                  <p className="text-sm font-medium">Predicted Risk Score</p>
                  <p className="text-2xl font-bold text-destructive">
                    {riskTwin.predictionTrend[riskTwin.predictionTrend.length - 1]?.score}%
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <TrendingUp className="h-5 w-5 text-destructive" />
                  <span className="text-sm font-medium">+17%</span>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Normal vs Anomalous Behavior Summary */}
        <div className="pt-4 border-t border-border/50">
          <h4 className="font-semibold text-sm mb-3">Behavior Analysis Summary</h4>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-4 rounded-lg bg-success/5 border border-success/20">
              <div className="flex items-center gap-2 mb-2">
                <div className="w-3 h-3 rounded-full bg-success" />
                <span className="font-medium text-success">Normal Patterns</span>
              </div>
              <ul className="text-sm space-y-1">
                <li className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-success" />
                  <span>Standard login times</span>
                </li>
                <li className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-success" />
                  <span>Consistent access patterns</span>
                </li>
                <li className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-success" />
                  <span>Expected data volume</span>
                </li>
              </ul>
            </div>
            <div className="p-4 rounded-lg bg-destructive/5 border border-destructive/20">
              <div className="flex items-center gap-2 mb-2">
                <div className="w-3 h-3 rounded-full bg-destructive" />
                <span className="font-medium text-destructive">Anomalous Patterns</span>
              </div>
              <ul className="text-sm space-y-1">
                <li className="flex items-center gap-2">
                  <AlertTriangle className="h-3 w-3 text-destructive" />
                  <span>After-hours access</span>
                </li>
                <li className="flex items-center gap-2">
                  <AlertTriangle className="h-3 w-3 text-destructive" />
                  <span>Unusual data volume</span>
                </li>
                <li className="flex items-center gap-2">
                  <AlertTriangle className="h-3 w-3 text-destructive" />
                  <span>Geolocation anomalies</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}