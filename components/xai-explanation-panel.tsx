"use client"

import * as React from "react"
import { Shield, Brain, Info, CheckCircle2, XCircle, ChevronRight, Clock, AlertTriangle, TrendingUp, TrendingDown } from "lucide-react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip"
import { getXAIExplanation } from "@/lib/mock-data"
import { cn } from "@/lib/utils"

interface XAIExplanationPanelProps {
  incidentId: string
  className?: string
}

export function XAIExplanationPanel({ incidentId, className }: XAIExplanationPanelProps) {
  const data = getXAIExplanation(incidentId)
  const [feedback, setFeedback] = React.useState<"correct" | "incorrect" | null>(null)
  const [expandedSignals, setExpandedSignals] = React.useState(false)

  return (
    <Card className={cn("overflow-hidden border-primary/20 bg-card/50 backdrop-blur-sm", className)}>
      <CardHeader className="border-b border-border/50 bg-muted/30">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Brain className="h-5 w-5 text-primary" />
            <CardTitle className="text-lg">AI Decision Explanation</CardTitle>
          </div>
          <Badge variant="outline" className="bg-primary/10 text-primary border-primary/20">
            Explainable AI (v2.4)
          </Badge>
        </div>
        <CardDescription>Natural language reasoning for autonomous response</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6 pt-6">
        {/* Confidence Meter */}
        <div className="space-y-2">
          <div className="flex items-center justify-between text-sm">
            <span className="text-muted-foreground font-medium">Confidence Score</span>
            <span className="font-bold text-primary">{data.confidenceScore}%</span>
          </div>
          <Progress value={data.confidenceScore} className="h-2" />
        </div>

        {/* reasoning */}
        <div className="rounded-lg bg-muted/50 p-4 border border-border/50">
          <h4 className="text-sm font-semibold mb-2 flex items-center gap-2">
            <Info className="h-4 w-4 text-primary" />
            Decision Logic
          </h4>
          <p className="text-sm text-muted-foreground leading-relaxed">{data.reasoning}</p>
        </div>

        {/* Signals */}
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <h4 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">Signals Considered</h4>
            <Button 
              variant="ghost" 
              size="sm" 
              className="h-6 p-0 text-xs text-muted-foreground"
              onClick={() => setExpandedSignals(!expandedSignals)}
            >
              {expandedSignals ? "Show Less" : "Show All"}
              <ChevronRight className={cn("h-3 w-3 ml-1 transition-transform", expandedSignals && "rotate-90")} />
            </Button>
          </div>
          
          <div className="grid gap-2">
            {data.signals.slice(0, expandedSignals ? undefined : 3).map((signal, index) => (
              <div
                key={index}
                className="flex items-center justify-between rounded-md p-2 text-xs bg-background/50 border border-border/30"
              >
                <div className="flex items-center gap-2">
                  <div
                    className={cn(
                      "h-1.5 w-1.5 rounded-full",
                      signal.status === "negative" && "bg-destructive shadow-[0_0_8px_rgba(239,68,68,0.5)]",
                      signal.status === "positive" && "bg-success shadow-[0_0_8px_rgba(34,197,94,0.5)]",
                      signal.status === "neutral" && "bg-muted-foreground",
                    )}
                  />
                  <span className="font-medium">{signal.name}</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-muted-foreground">Impact: {signal.weight}%</span>
                  <TooltipProvider>
                    <Tooltip>
                      <TooltipTrigger>
                        <Info className="h-3 w-3 text-muted-foreground" />
                      </TooltipTrigger>
                      <TooltipContent>Contribution to final risk calculation</TooltipContent>
                    </Tooltip>
                  </TooltipProvider>
                </div>
              </div>
            ))}
            {!expandedSignals && data.signals.length > 3 && (
              <div className="text-xs text-muted-foreground text-center py-2">
                +{data.signals.length - 3} more signals...
              </div>
            )}
          </div>
        </div>

        {/* Autonomous Action */}
        <div className="rounded-lg border border-primary/30 bg-primary/5 p-4">
          <h4 className="text-sm font-bold text-primary mb-1">Autonomous Action Taken</h4>
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium">{data.actionChosen}</span>
            <Shield className="h-4 w-4 text-primary" />
          </div>
        </div>

        {/* Additional Info */}
        <div className="grid grid-cols-2 gap-4">
          <div className="rounded-lg border border-border/50 p-3">
            <div className="flex items-center gap-2 mb-2">
              <Clock className="h-4 w-4 text-muted-foreground" />
              <span className="text-xs font-medium text-muted-foreground">Decision Time</span>
            </div>
            <p className="text-sm font-semibold">0.84s</p>
            <p className="text-xs text-muted-foreground">From detection to action</p>
          </div>
          <div className="rounded-lg border border-border/50 p-3">
            <div className="flex items-center gap-2 mb-2">
              <AlertTriangle className="h-4 w-4 text-muted-foreground" />
              <span className="text-xs font-medium text-muted-foreground">Risk Reduction</span>
            </div>
            <p className="text-sm font-semibold">-68%</p>
            <p className="text-xs text-muted-foreground">Post-action assessment</p>
          </div>
        </div>
      </CardContent>
      <CardFooter className="border-t border-border/50 bg-muted/30 py-3 flex items-center justify-between">
        <span className="text-xs text-muted-foreground italic">Was this decision correct?</span>
        <div className="flex items-center gap-2">
          <Button
            variant="ghost"
            size="sm"
            className={cn("h-8 px-2 gap-1", feedback === "correct" && "text-success bg-success/10")}
            onClick={() => setFeedback("correct")}
          >
            <CheckCircle2 className="h-4 w-4" />
            Correct
          </Button>
          <Button
            variant="ghost"
            size="sm"
            className={cn("h-8 px-2 gap-1", feedback === "incorrect" && "text-destructive bg-destructive/10")}
            onClick={() => setFeedback("incorrect")}
          >
            <XCircle className="h-4 w-4" />
            Incorrect
          </Button>
        </div>
      </CardFooter>
    </Card>
  )
}