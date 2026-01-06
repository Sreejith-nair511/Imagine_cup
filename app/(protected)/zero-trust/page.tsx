"use client"

import { Shield, CheckCircle2, AlertTriangle, XCircle, RefreshCw } from "lucide-react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { getZeroTrustPillars } from "@/lib/mock-data"
import { cn } from "@/lib/utils"

export default function ZeroTrustPage() {
  const pillars = getZeroTrustPillars()

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-primary/10">
              <Shield className="w-6 h-6 text-primary" />
            </div>
            <div>
              <h1 className="text-3xl font-bold tracking-tight">Zero Trust Enforcement</h1>
              <p className="text-muted-foreground">Real-time validation across all trust pillars</p>
            </div>
          </div>
          <Button variant="outline" size="sm" className="gap-2 bg-transparent">
            <RefreshCw className="h-4 w-4" />
            Refresh Status
          </Button>
        </div>
      </div>

      {/* Overall Trust Score */}
      <Card className="border-primary/20 bg-gradient-to-br from-primary/5 to-background">
        <CardHeader>
          <CardTitle className="flex items-center justify-between">
            <span>Overall Trust Score</span>
            <span className="text-3xl font-bold text-primary">68%</span>
          </CardTitle>
          <CardDescription>Composite validation status across all security dimensions</CardDescription>
        </CardHeader>
        <CardContent>
          <Progress value={68} className="h-3" />
        </CardContent>
      </Card>

      {/* Trust Pillars Grid */}
      <div className="grid gap-6 md:grid-cols-2">
        {pillars.map((pillar) => {
          const StatusIcon =
            pillar.status === "verified" ? CheckCircle2 : pillar.status === "limited" ? AlertTriangle : XCircle

          const statusColor =
            pillar.status === "verified"
              ? "text-success"
              : pillar.status === "limited"
                ? "text-warning"
                : "text-destructive"

          const borderColor =
            pillar.status === "verified"
              ? "border-success/30"
              : pillar.status === "limited"
                ? "border-warning/30"
                : "border-destructive/30"

          const bgColor =
            pillar.status === "verified"
              ? "bg-success/5"
              : pillar.status === "limited"
                ? "bg-warning/5"
                : "bg-destructive/5"

          return (
            <Card key={pillar.id} className={cn("overflow-hidden backdrop-blur-sm border-2", borderColor, bgColor)}>
              <CardHeader className="pb-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div
                      className={cn(
                        "flex items-center justify-center w-12 h-12 rounded-lg",
                        pillar.status === "verified" && "bg-success/10",
                        pillar.status === "limited" && "bg-warning/10",
                        pillar.status === "blocked" && "bg-destructive/10",
                      )}
                    >
                      <StatusIcon className={cn("w-6 h-6", statusColor)} />
                    </div>
                    <div>
                      <CardTitle className="text-xl">{pillar.name}</CardTitle>
                      <Badge
                        variant="outline"
                        className={cn(
                          "mt-1 uppercase text-[10px] font-bold",
                          pillar.status === "verified" && "bg-success/10 text-success border-success/30",
                          pillar.status === "limited" && "bg-warning/10 text-warning border-warning/30",
                          pillar.status === "blocked" && "bg-destructive/10 text-destructive border-destructive/30",
                        )}
                      >
                        {pillar.status}
                      </Badge>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className={cn("text-3xl font-bold", statusColor)}>{pillar.score}</div>
                    <div className="text-xs text-muted-foreground">Trust Score</div>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="space-y-2">
                  <div className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                    Status Details
                  </div>
                  <ul className="space-y-2">
                    {pillar.details.map((detail, idx) => (
                      <li key={idx} className="flex items-start gap-2 text-sm">
                        <div className="mt-1 h-1.5 w-1.5 rounded-full bg-muted-foreground shrink-0" />
                        <span className="text-foreground/90">{detail}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <Progress value={pillar.score} className="h-1.5" />
              </CardContent>
            </Card>
          )
        })}
      </div>

      {/* Status Legend */}
      <Card className="border-muted">
        <CardHeader>
          <CardTitle className="text-sm">Status Indicators</CardTitle>
        </CardHeader>
        <CardContent className="flex flex-wrap gap-4 text-sm">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="h-4 w-4 text-success" />
            <span className="text-muted-foreground">
              <span className="font-semibold text-success">Verified:</span> Full trust established
            </span>
          </div>
          <div className="flex items-center gap-2">
            <AlertTriangle className="h-4 w-4 text-warning" />
            <span className="text-muted-foreground">
              <span className="font-semibold text-warning">Limited:</span> Conditional access
            </span>
          </div>
          <div className="flex items-center gap-2">
            <XCircle className="h-4 w-4 text-destructive" />
            <span className="text-muted-foreground">
              <span className="font-semibold text-destructive">Blocked:</span> Access denied
            </span>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
