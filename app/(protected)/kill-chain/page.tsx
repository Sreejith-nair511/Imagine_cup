"use client"

import * as React from "react"
import {
  Target,
  Mail,
  Brain,
  Key,
  TrendingUp,
  Database,
  ShieldCheck,
  AlertTriangle,
  XCircle,
  ChevronRight,
} from "lucide-react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { getKillChainNodes } from "@/lib/mock-data"
import { cn } from "@/lib/utils"

const phaseIcons = {
  phishing: Mail,
  manipulation: Brain,
  exposure: Key,
  escalation: TrendingUp,
  risk: Database,
}

export default function KillChainPage() {
  const nodes = getKillChainNodes()
  const [selectedNode, setSelectedNode] = React.useState<string | null>(null)

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="space-y-2">
        <div className="flex items-center gap-3">
          <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-destructive/10">
            <Target className="w-6 h-6 text-destructive" />
          </div>
          <div>
            <h1 className="text-3xl font-bold tracking-tight">Social Engineering Kill-Chain</h1>
            <p className="text-muted-foreground">Autonomous threat interception visualization</p>
          </div>
        </div>
      </div>

      {/* Kill-Chain Flow */}
      <Card className="border-primary/20 bg-card/50 backdrop-blur-sm overflow-hidden">
        <CardHeader>
          <CardTitle>Attack Timeline & Intervention Points</CardTitle>
          <CardDescription>Real-time SentinelAI autonomous intervention across attack phases</CardDescription>
        </CardHeader>
        <CardContent className="pb-6">
          <div className="relative">
            {/* Flow Line */}
            <div className="absolute top-12 left-8 right-8 h-0.5 bg-gradient-to-r from-destructive via-warning to-success z-0" />

            {/* Nodes */}
            <div className="grid grid-cols-1 md:grid-cols-5 gap-4 relative z-10">
              {nodes.map((node, idx) => {
                const Icon = phaseIcons[node.phase]
                const StatusIcon =
                  node.status === "intercepted" ? ShieldCheck : node.status === "detected" ? AlertTriangle : XCircle

                const statusColor =
                  node.status === "intercepted"
                    ? "text-success"
                    : node.status === "detected"
                      ? "text-warning"
                      : "text-destructive"

                const bgColor =
                  node.status === "intercepted"
                    ? "bg-success/10"
                    : node.status === "detected"
                      ? "bg-warning/10"
                      : "bg-destructive/10"

                const borderColor =
                  node.status === "intercepted"
                    ? "border-success/30"
                    : node.status === "detected"
                      ? "border-warning/30"
                      : "border-destructive/30"

                return (
                  <button
                    key={node.id}
                    onClick={() => setSelectedNode(selectedNode === node.id ? null : node.id)}
                    className={cn(
                      "relative flex flex-col items-center text-center space-y-2 rounded-lg p-4 border-2 transition-all hover:scale-105 cursor-pointer",
                      borderColor,
                      bgColor,
                      selectedNode === node.id && "ring-2 ring-primary",
                    )}
                  >
                    {/* Status Icon */}
                    <div className="absolute -top-3 -right-3">
                      <div className={cn("rounded-full p-1.5 bg-background border-2", borderColor)}>
                        <StatusIcon className={cn("h-4 w-4", statusColor)} />
                      </div>
                    </div>

                    {/* Phase Icon */}
                    <div
                      className={cn(
                        "flex items-center justify-center w-14 h-14 rounded-full border-2",
                        borderColor,
                        bgColor,
                      )}
                    >
                      <Icon className={cn("w-7 h-7", statusColor)} />
                    </div>

                    {/* Phase Info */}
                    <div className="space-y-1">
                      <Badge variant="outline" className="uppercase text-[9px] font-bold">
                        Phase {idx + 1}
                      </Badge>
                      <p className="text-xs font-bold leading-tight">{node.title}</p>
                      <p className="text-[10px] text-muted-foreground">{node.timestamp}</p>
                    </div>

                    {/* Connector Arrow */}
                    {idx < nodes.length - 1 && (
                      <div className="hidden md:block absolute -right-6 top-1/2 -translate-y-1/2">
                        <ChevronRight className="h-5 w-5 text-muted-foreground" />
                      </div>
                    )}
                  </button>
                )
              })}
            </div>
          </div>

          {/* Details Panel */}
          {selectedNode && (
            <div className="mt-6 p-4 rounded-lg border border-primary/30 bg-primary/5 animate-in fade-in slide-in-from-top-2">
              {(() => {
                const node = nodes.find((n) => n.id === selectedNode)
                if (!node) return null

                return (
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <h4 className="font-bold text-primary">{node.title}</h4>
                      <Badge
                        variant="outline"
                        className={cn(
                          "uppercase text-[10px] font-bold",
                          node.status === "intercepted" && "bg-success/10 text-success border-success/30",
                          node.status === "detected" && "bg-warning/10 text-warning border-warning/30",
                          node.status === "bypassed" && "bg-destructive/10 text-destructive border-destructive/30",
                        )}
                      >
                        {node.status}
                      </Badge>
                    </div>
                    <p className="text-sm text-muted-foreground">{node.description}</p>
                    <div className="pt-2 flex items-center gap-2">
                      <ShieldCheck className="h-4 w-4 text-primary" />
                      <span className="text-xs font-semibold text-primary">
                        SentinelAI intervention deployed at this phase
                      </span>
                    </div>
                  </div>
                )
              })()}
            </div>
          )}
        </CardContent>
      </Card>

      {/* Stats */}
      <div className="grid gap-4 md:grid-cols-3">
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm text-muted-foreground">Phases Intercepted</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-success">3 / 5</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm text-muted-foreground">Detection Latency</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-primary">2.4s</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm text-muted-foreground">Autonomous Actions</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-primary">4</div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
