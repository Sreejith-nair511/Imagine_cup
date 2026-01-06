"use client"

import * as React from "react"
import { AlertTriangle, Clock, CheckCircle2, XCircle, Search, Eye } from "lucide-react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle } from "@/components/ui/sheet"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { getIncidents, type Incident } from "@/lib/mock-data"
import { cn } from "@/lib/utils"
import { Suspense } from "react"

function IncidentsContent() {
  const [incidents] = React.useState<Incident[]>(getIncidents())
  const [selectedIncident, setSelectedIncident] = React.useState<Incident | null>(null)
  const [searchQuery, setSearchQuery] = React.useState("")
  const [statusFilter, setStatusFilter] = React.useState<string>("all")
  const [severityFilter, setSeverityFilter] = React.useState<string>("all")

  const filteredIncidents = React.useMemo(() => {
    return incidents.filter((incident) => {
      const matchesSearch =
        searchQuery === "" ||
        incident.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        incident.id.toLowerCase().includes(searchQuery.toLowerCase())

      const matchesStatus = statusFilter === "all" || incident.status === statusFilter
      const matchesSeverity = severityFilter === "all" || incident.severity === severityFilter

      return matchesSearch && matchesStatus && matchesSeverity
    })
  }, [incidents, searchQuery, statusFilter, severityFilter])

  const getStatusIcon = (status: Incident["status"]) => {
    switch (status) {
      case "active":
        return <AlertTriangle className="h-4 w-4" />
      case "investigating":
        return <Clock className="h-4 w-4" />
      case "resolved":
        return <CheckCircle2 className="h-4 w-4" />
      case "false-positive":
        return <XCircle className="h-4 w-4" />
    }
  }

  const getStatusColor = (status: Incident["status"]) => {
    switch (status) {
      case "active":
        return "text-destructive"
      case "investigating":
        return "text-warning"
      case "resolved":
        return "text-success"
      case "false-positive":
        return "text-muted-foreground"
    }
  }

  const getSeverityBadge = (severity: Incident["severity"]) => {
    switch (severity) {
      case "critical":
        return <Badge variant="destructive">Critical</Badge>
      case "high":
        return <Badge className="bg-warning text-warning-foreground">High</Badge>
      case "medium":
        return <Badge variant="secondary">Medium</Badge>
      case "low":
        return <Badge variant="outline">Low</Badge>
    }
  }

  function formatDate(dateString: string) {
    return new Date(dateString).toLocaleString("en-US", {
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    })
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="space-y-2">
        <h1 className="text-3xl font-bold tracking-tight">Incident Management</h1>
        <p className="text-muted-foreground">Monitor and respond to security incidents detected by AI</p>
      </div>

      {/* Filters */}
      <Card>
        <CardContent className="pt-6">
          <div className="flex flex-col gap-4 md:flex-row md:items-center">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search incidents by title or ID..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-9"
                />
              </div>
            </div>
            <div className="flex gap-2">
              <Select value={statusFilter} onValueChange={setStatusFilter}>
                <SelectTrigger className="w-[160px]">
                  <SelectValue placeholder="Status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Statuses</SelectItem>
                  <SelectItem value="active">Active</SelectItem>
                  <SelectItem value="investigating">Investigating</SelectItem>
                  <SelectItem value="resolved">Resolved</SelectItem>
                  <SelectItem value="false-positive">False Positive</SelectItem>
                </SelectContent>
              </Select>
              <Select value={severityFilter} onValueChange={setSeverityFilter}>
                <SelectTrigger className="w-[160px]">
                  <SelectValue placeholder="Severity" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Severities</SelectItem>
                  <SelectItem value="critical">Critical</SelectItem>
                  <SelectItem value="high">High</SelectItem>
                  <SelectItem value="medium">Medium</SelectItem>
                  <SelectItem value="low">Low</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Incidents Table */}
      <Card>
        <CardHeader>
          <CardTitle>Active Incidents ({filteredIncidents.length})</CardTitle>
          <CardDescription>Click any incident to view detailed information</CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>ID</TableHead>
                <TableHead>Title</TableHead>
                <TableHead>Severity</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Assignee</TableHead>
                <TableHead>Detected</TableHead>
                <TableHead>AI Confidence</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredIncidents.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={8} className="text-center text-muted-foreground py-8">
                    No incidents match your filters
                  </TableCell>
                </TableRow>
              ) : (
                filteredIncidents.map((incident) => (
                  <TableRow key={incident.id} className="cursor-pointer" onClick={() => setSelectedIncident(incident)}>
                    <TableCell className="font-mono text-sm">{incident.id}</TableCell>
                    <TableCell className="font-medium max-w-xs truncate">{incident.title}</TableCell>
                    <TableCell>{getSeverityBadge(incident.severity)}</TableCell>
                    <TableCell>
                      <div className={cn("flex items-center gap-2 capitalize", getStatusColor(incident.status))}>
                        {getStatusIcon(incident.status)}
                        {incident.status.replace("-", " ")}
                      </div>
                    </TableCell>
                    <TableCell className="text-muted-foreground">{incident.assignee || "Unassigned"}</TableCell>
                    <TableCell className="text-sm text-muted-foreground">{formatDate(incident.detectedAt)}</TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <div className="w-full max-w-[60px] h-2 bg-muted rounded-full overflow-hidden">
                          <div
                            className={cn(
                              "h-full rounded-full",
                              incident.aiConfidence >= 80
                                ? "bg-success"
                                : incident.aiConfidence >= 60
                                  ? "bg-warning"
                                  : "bg-destructive",
                            )}
                            style={{ width: `${incident.aiConfidence}%` }}
                          />
                        </div>
                        <span className="text-sm text-muted-foreground">{incident.aiConfidence}%</span>
                      </div>
                    </TableCell>
                    <TableCell className="text-right">
                      <Button variant="ghost" size="sm" onClick={() => setSelectedIncident(incident)}>
                        <Eye className="h-4 w-4" />
                      </Button>
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {/* Incident Detail Drawer */}
      <Sheet open={!!selectedIncident} onOpenChange={(open) => !open && setSelectedIncident(null)}>
        <SheetContent className="sm:max-w-2xl overflow-y-auto">
          {selectedIncident && (
            <>
              <SheetHeader>
                <div className="flex items-start justify-between gap-4">
                  <div className="space-y-1">
                    <SheetTitle>{selectedIncident.title}</SheetTitle>
                    <SheetDescription className="font-mono">{selectedIncident.id}</SheetDescription>
                  </div>
                  {getSeverityBadge(selectedIncident.severity)}
                </div>
              </SheetHeader>

              <div className="space-y-6 mt-6">
                {/* Status Section */}
                <div>
                  <h3 className="text-sm font-medium mb-2">Status</h3>
                  <div className={cn("flex items-center gap-2 capitalize", getStatusColor(selectedIncident.status))}>
                    {getStatusIcon(selectedIncident.status)}
                    <span className="font-medium">{selectedIncident.status.replace("-", " ")}</span>
                  </div>
                </div>

                {/* AI Confidence */}
                <div>
                  <h3 className="text-sm font-medium mb-2">AI Confidence Score</h3>
                  <div className="flex items-center gap-3">
                    <div className="flex-1 h-3 bg-muted rounded-full overflow-hidden">
                      <div
                        className={cn(
                          "h-full rounded-full transition-all",
                          selectedIncident.aiConfidence >= 80
                            ? "bg-success"
                            : selectedIncident.aiConfidence >= 60
                              ? "bg-warning"
                              : "bg-destructive",
                        )}
                        style={{ width: `${selectedIncident.aiConfidence}%` }}
                      />
                    </div>
                    <span className="text-sm font-medium w-12">{selectedIncident.aiConfidence}%</span>
                  </div>
                </div>

                {/* Description */}
                <div>
                  <h3 className="text-sm font-medium mb-2">Description</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{selectedIncident.description}</p>
                </div>

                {/* Timeline */}
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <h3 className="text-sm font-medium mb-2">Detected At</h3>
                    <p className="text-sm text-muted-foreground">{formatDate(selectedIncident.detectedAt)}</p>
                  </div>
                  {selectedIncident.resolvedAt && (
                    <div>
                      <h3 className="text-sm font-medium mb-2">Resolved At</h3>
                      <p className="text-sm text-muted-foreground">{formatDate(selectedIncident.resolvedAt)}</p>
                    </div>
                  )}
                </div>

                {/* Assignee */}
                <div>
                  <h3 className="text-sm font-medium mb-2">Assigned To</h3>
                  <p className="text-sm text-muted-foreground">{selectedIncident.assignee || "Unassigned"}</p>
                </div>

                {/* Affected Users */}
                <div>
                  <h3 className="text-sm font-medium mb-2">Affected Users</h3>
                  <div className="flex flex-wrap gap-2">
                    {selectedIncident.affectedUsers.map((user) => (
                      <Badge key={user} variant="secondary" className="font-mono text-xs">
                        {user}
                      </Badge>
                    ))}
                  </div>
                </div>

                {/* Tags */}
                <div>
                  <h3 className="text-sm font-medium mb-2">Tags</h3>
                  <div className="flex flex-wrap gap-2">
                    {selectedIncident.tags.map((tag) => (
                      <Badge key={tag} variant="outline" className="capitalize">
                        {tag}
                      </Badge>
                    ))}
                  </div>
                </div>

                {/* Actions */}
                <div className="flex gap-2 pt-4 border-t">
                  <Button className="flex-1">Investigate</Button>
                  <Button variant="outline" className="flex-1 bg-transparent">
                    Mark as Resolved
                  </Button>
                </div>
              </div>
            </>
          )}
        </SheetContent>
      </Sheet>
    </div>
  )
}

export default function IncidentsPage() {
  return (
    <Suspense fallback={null}>
      <IncidentsContent />
    </Suspense>
  )
}
