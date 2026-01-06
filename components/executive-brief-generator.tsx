"use client"

import * as React from "react"
import { FileText, Download, TrendingDown, Shield, CheckCircle2, Loader2 } from "lucide-react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { getExecutiveBrief } from "@/lib/mock-data"
import { useToast } from "@/hooks/use-toast"

export function ExecutiveBriefGenerator() {
  const [isGenerating, setIsGenerating] = React.useState(false)
  const { toast } = useToast()
  const brief = getExecutiveBrief()

  const handleGenerate = () => {
    setIsGenerating(true)
    setTimeout(() => {
      setIsGenerating(false)
      toast({
        title: "Executive Brief Ready",
        description: "Your PDF security summary has been generated successfully.",
      })
    }, 2500)
  }

  return (
    <Card className="h-full border-primary/10 shadow-lg">
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle>Executive Security Brief</CardTitle>
          <FileText className="h-5 w-5 text-primary" />
        </div>
        <CardDescription>One-click automated security summary for stakeholders</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <p className="text-xs text-muted-foreground uppercase font-semibold tracking-wider">Detection Accuracy</p>
              <div className="flex items-end gap-2">
                <span className="text-2xl font-bold text-primary">{brief.keyMetrics.aiAccuracy}%</span>
                <Badge variant="outline" className="text-[10px] text-success border-success/20 mb-1">
                  +1.2%
                </Badge>
              </div>
              <Progress value={brief.keyMetrics.aiAccuracy} className="h-1" />
            </div>
            <div className="space-y-2">
              <p className="text-xs text-muted-foreground uppercase font-semibold tracking-wider">Avg Response</p>
              <div className="flex items-end gap-2">
                <span className="text-2xl font-bold">{brief.keyMetrics.avgResponseTime}</span>
                <Badge variant="outline" className="text-[10px] text-success border-success/20 mb-1">
                  Autonomous
                </Badge>
              </div>
              <div className="flex items-center gap-1 text-[10px] text-muted-foreground">
                <TrendingDown className="h-3 w-3 text-success" />
                <span>Reduced from 4.2m</span>
              </div>
            </div>
          </div>

          <div className="space-y-3">
            <p className="text-xs font-bold text-muted-foreground uppercase">Top Prevented Incidents</p>
            <div className="space-y-2">
              {brief.incidentsPrevented.slice(0, 2).map((incident, i) => (
                <div
                  key={i}
                  className="flex items-center justify-between p-2 rounded-md bg-accent/30 border border-border/50"
                >
                  <div className="flex items-center gap-2">
                    <Shield className="h-4 w-4 text-success" />
                    <div>
                      <p className="text-xs font-semibold">{incident.category}</p>
                      <p className="text-[10px] text-muted-foreground">{incident.count} attempts blocked</p>
                    </div>
                  </div>
                  <Badge variant="secondary" className="text-[9px] bg-success/10 text-success border-success/20">
                    PROTECTED
                  </Badge>
                </div>
              ))}
            </div>
          </div>

          <div className="p-3 rounded-lg bg-primary/5 border border-primary/10">
            <div className="flex items-start gap-3">
              <CheckCircle2 className="h-5 w-5 text-primary mt-0.5" />
              <div className="space-y-1">
                <p className="text-sm font-semibold">Autonomous Impact</p>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  SentinelAI autonomously handled <span className="text-primary font-bold">46%</span> of all
                  low-to-medium risk signals, saving approximately{" "}
                  <span className="font-bold">14.5 SOC analyst hours</span> this period.
                </p>
              </div>
            </div>
          </div>
        </div>

        <Button className="w-full gap-2 font-semibold" onClick={handleGenerate} disabled={isGenerating}>
          {isGenerating ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              Generating Brief...
            </>
          ) : (
            <>
              <Download className="h-4 w-4" />
              Generate Executive Brief
            </>
          )}
        </Button>
      </CardContent>
    </Card>
  )
}
