"use client"

import * as React from "react"
import { Play, Zap, TrendingDown, TrendingUp, Activity, ChevronRight, ShieldCheck, Clock, AlertTriangle, CheckCircle2, RotateCcw } from "lucide-react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardAction } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Switch } from "@/components/ui/switch"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { cn } from "@/lib/utils"
import { Area, AreaChart, CartesianGrid, ResponsiveContainer, XAxis, YAxis, Tooltip, Line, LineChart } from "recharts"
import { getSimulationTimeline } from "@/lib/mock-data"

export function AutonomousSimulator() {
  const [isSimulating, setIsSimulating] = React.useState(false)
  const [selectedAction, setSelectedAction] = React.useState("restrict-access")
  const [timeline, setTimeline] = React.useState(getSimulationTimeline("restrict-access"))
  const [simulating, setSimulating] = React.useState(false)
  const [currentStep, setCurrentStep] = React.useState(0)

  const handleActionChange = (action: string) => {
    setSelectedAction(action)
    setTimeline(getSimulationTimeline(action))
    setCurrentStep(0)
  }

  const handleRunSimulation = () => {
    if (!isSimulating) return
    
    setSimulating(true)
    setCurrentStep(0)
    
    // Simulate each step of the simulation
    let step = 0
    const interval = setInterval(() => {
      if (step < timeline.length - 1) {
        setCurrentStep(step)
        step++
      } else {
        setCurrentStep(step)
        clearInterval(interval)
        setTimeout(() => setSimulating(false), 1000)
      }
    }, 1500)
  }

  const chartData = timeline.map((step, index) => ({
    time: step.timestamp,
    risk: step.riskScoreAfter,
    actual: index <= currentStep ? step.riskScoreAfter : null,
    projected: index > currentStep ? step.riskScoreAfter : null,
    step: index
  }))

  const currentRisk = timeline[currentStep]?.riskScoreAfter || timeline[0]?.riskScoreBefore || 0
  
  // Calculate risk reduction percentage
  const initialRisk = timeline[0]?.riskScoreBefore || 0
  const finalRisk = timeline[timeline.length - 1]?.riskScoreAfter || initialRisk
  const riskReduction = initialRisk > 0 ? Math.round(((initialRisk - finalRisk) / initialRisk) * 100) : 0

  return (
    <Card className="border-primary/20 bg-gradient-to-br from-card to-card/90 backdrop-blur-sm overflow-hidden h-full">
      <CardHeader className="pb-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-xl bg-gradient-to-br from-primary/10 to-primary/5 border border-primary/20">
              <Zap className="h-5 w-5 text-primary" />
            </div>
            <div>
              <CardTitle className="text-xl font-bold">Autonomous Response Simulator</CardTitle>
              <CardDescription className="text-sm">Test autonomous response outcomes before deployment</CardDescription>
            </div>
          </div>
          <CardAction>
            <Badge variant="outline" className="bg-gradient-to-r from-warning/10 to-warning/5 text-warning border-warning/30 font-semibold">
              {simulating ? 'RUNNING...' : 'SIMULATION MODE'}
            </Badge>
          </CardAction>
        </div>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="flex flex-col lg:flex-row gap-6">
          <div className="w-full lg:w-1/3 space-y-5">
            <div className="flex items-center justify-between space-x-2">
              <Label htmlFor="sim-mode" className="text-sm font-medium">
                Enable Simulation
              </Label>
              <Switch id="sim-mode" checked={isSimulating} onCheckedChange={setIsSimulating} />
            </div>

            <div className="space-y-3">
              <Label className="text-xs uppercase tracking-wider text-muted-foreground font-semibold">Select Response Action</Label>
              <div className="grid gap-3">
                {[
                  { id: "require-mfa", label: "Require MFA Refresh", impact: "Low impact", description: "Forces user to re-authenticate with MFA" },
                  { id: "restrict-access", label: "Restrict Network Access", impact: "High impact", description: "Limits access to sensitive resources" },
                  { id: "silent-monitoring", label: "Silent Monitoring (AI)", impact: "Observational", description: "Increases monitoring without user awareness" },
                ].map((action) => (
                  <button
                    key={action.id}
                    onClick={() => handleActionChange(action.id)}
                    disabled={!isSimulating}
                    className={cn(
                      "flex flex-col items-start rounded-xl border p-4 text-left transition-all duration-200",
                      selectedAction === action.id
                        ? "border-primary bg-primary/5 ring-2 ring-primary/20 shadow-sm"
                        : "border-border/50 bg-background/50 hover:bg-accent/30 hover:border-border/70",
                      !isSimulating && "opacity-50 cursor-not-allowed",
                    )}
                  >
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-sm font-semibold">{action.label}</span>
                      {selectedAction === action.id && <CheckCircle2 className="h-4 w-4 text-primary ml-auto" />}
                    </div>
                    <span className="text-xs text-muted-foreground">{action.impact}</span>
                    <p className="text-xs text-muted-foreground/80 mt-2">{action.description}</p>
                  </button>
                ))}
              </div>
            </div>

            <Button 
              className="w-full gap-2 bg-gradient-to-r from-primary to-primary/90 shadow-lg hover:shadow-xl transition-all duration-300 py-6"
              disabled={!isSimulating || simulating}
              onClick={handleRunSimulation}
            >
              {simulating ? (
                <>
                  <RotateCcw className="h-4 w-4 animate-spin" /> Simulating...
                </>
              ) : (
                <>
                  <Play className="h-4 w-4" /> Run Prediction
                </>
              )}
            </Button>
            
            {/* Risk Summary */}
            <div className="space-y-4">
              <div className="p-4 rounded-xl bg-gradient-to-br from-muted/50 to-muted/30 border border-border/50">
                <h4 className="text-sm font-semibold mb-3 text-foreground">Risk Impact Summary</h4>
                <div className="space-y-3">
                  <div>
                    <div className="flex justify-between text-sm mb-1">
                      <span className="text-muted-foreground">Initial Risk</span>
                      <span className="font-medium">{initialRisk}%</span>
                    </div>
                    <Progress value={initialRisk} className="h-2" />
                  </div>
                  <div>
                    <div className="flex justify-between text-sm mb-1">
                      <span className="text-muted-foreground">Current Risk</span>
                      <span className="font-medium">{currentRisk}%</span>
                    </div>
                    <Progress value={currentRisk} className="h-2" />
                  </div>
                  <div className="pt-2 border-t border-border/30">
                    <div className="flex justify-between">
                      <span className="text-sm font-medium">Risk Reduction</span>
                      <span className="text-lg font-bold text-success">-{riskReduction}%</span>
                    </div>
                  </div>
                </div>
              </div>
              
              {/* Action Confidence */}
              <div className="p-4 rounded-xl bg-gradient-to-br from-blue-50/30 to-blue-100/10 border border-blue-500/20">
                <div className="flex items-center gap-2 mb-2">
                  <ShieldCheck className="h-4 w-4 text-primary" />
                  <h4 className="text-sm font-semibold text-foreground">Action Confidence</h4>
                </div>
                <div className="flex items-center gap-3">
                  <div className="flex-1">
                    <div className="flex justify-between text-sm mb-1">
                      <span className="text-muted-foreground">Effectiveness</span>
                      <span className="font-medium">92%</span>
                    </div>
                    <Progress value={92} className="h-2" />
                  </div>
                  <Badge variant="secondary" className="bg-success/10 text-success border-success/20 text-xs">
                    HIGH
                  </Badge>
                </div>
              </div>
            </div>
          </div>

          <div className="w-full lg:w-2/3 space-y-5">
            <div className="h-64 rounded-xl bg-gradient-to-br from-muted/30 to-muted/20 border border-border/50 p-4 shadow-sm">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={chartData}>
                  <defs>
                    <linearGradient id="colorRisk" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="hsl(var(--primary))" stopOpacity={0.3} />
                      <stop offset="95%" stopColor="hsl(var(--primary))" stopOpacity={0.1} />
                    </linearGradient>
                    <linearGradient id="colorProjected" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="hsl(var(--muted-foreground))" stopOpacity={0.2} />
                      <stop offset="95%" stopColor="hsl(var(--muted-foreground))" stopOpacity={0.05} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="hsl(var(--border)/0.3)" />
                  <XAxis 
                    dataKey="time" 
                    axisLine={false} 
                    tickLine={false} 
                    tick={{ fontSize: 12 }} 
                    tickMargin={10}
                  />
                  <YAxis 
                    axisLine={false} 
                    tickLine={false} 
                    domain={[0, 100]} 
                    tick={{ fontSize: 12 }}
                    tickMargin={10}
                  />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "hsl(var(--card))",
                      border: "1px solid hsl(var(--border))",
                      borderRadius: "12px",
                      boxShadow: "0 10px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)",
                    }}
                    formatter={(value, name) => [
                      `${value}%`,
                      name === 'actual' ? 'Actual Risk' : name === 'projected' ? 'Projected Risk' : 'Risk'
                    ]}
                    labelFormatter={(label) => `Time: ${label}`}
                  />
                  {/* Projected risk line (dashed) */}
                  <Line
                    type="monotone"
                    dataKey="projected"
                    stroke="hsl(var(--muted-foreground))"
                    strokeWidth={2}
                    strokeDasharray="5 5"
                    dot={{ stroke: 'hsl(var(--muted-foreground))', strokeWidth: 2, r: 3, fill: 'hsl(var(--card))' }}
                    activeDot={{ r: 6, fill: 'hsl(var(--muted-foreground))' }}
                  />
                  {/* Actual risk line (solid) */}
                  <Area
                    type="monotone"
                    dataKey="actual"
                    stroke="hsl(var(--primary))"
                    strokeWidth={3}
                    fillOpacity={1}
                    fill="url(#colorRisk)"
                    animationDuration={1500}
                    animationBegin={0}
                  />
                  <Line
                    type="monotone"
                    dataKey="actual"
                    stroke="hsl(var(--primary))"
                    strokeWidth={3}
                    dot={{ stroke: 'hsl(var(--primary))', strokeWidth: 2, r: 4, fill: 'hsl(var(--card))' }}
                    activeDot={{ r: 6, fill: 'hsl(var(--primary))' }}
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>

            {/* Timeline */}
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h4 className="text-sm font-semibold text-foreground">Simulation Timeline</h4>
                <Badge variant="outline" className="text-xs">
                  Step {currentStep + 1} of {timeline.length}
                </Badge>
              </div>
              
              <div className="relative">
                <div className="absolute left-4 top-0 bottom-0 w-0.5 bg-border/50"></div>
                <div className="space-y-4 pl-8">
                  {timeline.map((step, index) => (
                    <div 
                      key={step.id} 
                      className={cn(
                        "relative flex items-start gap-4 p-3 rounded-lg transition-all duration-300",
                        index <= currentStep 
                          ? "bg-primary/5 border border-primary/20" 
                          : "bg-muted/30 border border-border/30",
                        index === currentStep && simulating && "ring-2 ring-primary/30 bg-primary/10"
                      )}
                    >
                      <div 
                        className={cn(
                          "absolute left-0 top-4 flex items-center justify-center w-6 h-6 rounded-full border-2",
                          index <= currentStep 
                            ? "bg-primary border-primary text-primary-foreground" 
                            : "bg-background border-border text-muted-foreground",
                          index === currentStep && simulating && "animate-pulse"
                        )}
                      >
                        {index < currentStep ? (
                          <CheckCircle2 className="w-3 h-3" />
                        ) : index === currentStep && simulating ? (
                          <div className="w-2 h-2 bg-current rounded-full animate-pulse" />
                        ) : (
                          <div className="w-2 h-2 bg-current rounded-full" />
                        )}
                      </div>
                      
                      <div className="flex-1">
                        <div className="flex items-center justify-between">
                          <span className="font-medium text-sm">{step.action}</span>
                          <span className="text-xs text-muted-foreground">{step.timestamp}</span>
                        </div>
                        <div className="flex items-center gap-2 mt-1">
                          <span className="text-xs text-muted-foreground">Risk: {step.riskScoreBefore}% → {step.riskScoreAfter}%</span>
                          {step.riskScoreAfter < step.riskScoreBefore && (
                            <TrendingDown className="h-3 w-3 text-success" />
                          )}
                          {step.riskScoreAfter > step.riskScoreBefore && (
                            <TrendingUp className="h-3 w-3 text-destructive" />
                          )}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </CardContent>
      <div className="bg-gradient-to-r from-muted/50 to-muted/30 px-6 py-4 border-t border-border/50 flex flex-col sm:flex-row items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <Activity className="h-3 w-3 text-success animate-pulse" />
          <span className="text-xs text-muted-foreground font-medium">
            AI Engine actively projecting state transitions
          </span>
        </div>
        <div className="flex items-center gap-2 text-xs text-muted-foreground">
          <ShieldCheck className="h-3 w-3 text-primary" />
          <span className="font-medium text-primary">SENTINEL-CORE v2.4</span>
          <span>•</span>
          <span>Autonomous Response Engine</span>
        </div>
      </div>
    </Card>
  )
}
