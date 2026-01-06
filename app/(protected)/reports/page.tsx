"use client"

import * as React from "react"
import { FileText, Download, Calendar, TrendingUp, AlertTriangle, Shield } from "lucide-react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

interface Report {
  id: string
  title: string
  type: "executive" | "technical" | "compliance"
  period: string
  generatedAt: string
  status: "ready" | "generating" | "scheduled"
  size: string
  highlights: {
    criticalThreats: number
    incidentsResolved: number
    riskReduction: number
  }
}

const REPORTS: Report[] = [
  {
    id: "REP-2024-001",
    title: "Executive Security Summary - Q4 2024",
    type: "executive",
    period: "Q4 2024",
    generatedAt: "2024-01-15T10:00:00Z",
    status: "ready",
    size: "2.4 MB",
    highlights: {
      criticalThreats: 7,
      incidentsResolved: 23,
      riskReduction: 18,
    },
  },
  {
    id: "REP-2024-002",
    title: "Technical Threat Analysis - December",
    type: "technical",
    period: "December 2024",
    generatedAt: "2024-01-01T08:00:00Z",
    status: "ready",
    size: "5.8 MB",
    highlights: {
      criticalThreats: 12,
      incidentsResolved: 45,
      riskReduction: 22,
    },
  },
  {
    id: "REP-2024-003",
    title: "SOC 2 Compliance Report",
    type: "compliance",
    period: "2024 Annual",
    generatedAt: "2024-01-10T14:00:00Z",
    status: "ready",
    size: "8.2 MB",
    highlights: {
      criticalThreats: 0,
      incidentsResolved: 156,
      riskReduction: 45,
    },
  },
]

export default function ReportsPage() {
  const [reports] = React.useState<Report[]>(REPORTS)
  const [reportType, setReportType] = React.useState<string>("all")
  const [timePeriod, setTimePeriod] = React.useState<string>("all")

  const filteredReports = React.useMemo(() => {
    return reports.filter((report) => {
      const matchesType = reportType === "all" || report.type === reportType
      return matchesType
    })
  }, [reports, reportType])

  const getReportIcon = (type: Report["type"]) => {
    switch (type) {
      case "executive":
        return <TrendingUp className="h-5 w-5" />
      case "technical":
        return <AlertTriangle className="h-5 w-5" />
      case "compliance":
        return <Shield className="h-5 w-5" />
    }
  }

  const getTypeColor = (type: Report["type"]) => {
    switch (type) {
      case "executive":
        return "text-primary"
      case "technical":
        return "text-warning"
      case "compliance":
        return "text-success"
    }
  }

  function formatDate(dateString: string) {
    return new Date(dateString).toLocaleDateString("en-US", {
      month: "long",
      day: "numeric",
      year: "numeric",
    })
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="space-y-2">
        <h1 className="text-3xl font-bold tracking-tight">Security Reports</h1>
        <p className="text-muted-foreground">Executive summaries and technical threat analysis</p>
      </div>

      {/* Stats Overview */}
      <div className="grid gap-4 md:grid-cols-3">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Reports</CardTitle>
            <FileText className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{reports.length}</div>
            <p className="text-xs text-muted-foreground mt-1">Available for download</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Incidents Analyzed</CardTitle>
            <AlertTriangle className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">224</div>
            <p className="text-xs text-muted-foreground mt-1">Across all reports</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Risk Reduction</CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">28.3%</div>
            <p className="text-xs text-muted-foreground mt-1">Quarter over quarter</p>
          </CardContent>
        </Card>
      </div>

      {/* Filters */}
      <Card>
        <CardContent className="pt-6">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div className="flex gap-2">
              <Select value={reportType} onValueChange={setReportType}>
                <SelectTrigger className="w-[180px]">
                  <SelectValue placeholder="Report Type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Types</SelectItem>
                  <SelectItem value="executive">Executive</SelectItem>
                  <SelectItem value="technical">Technical</SelectItem>
                  <SelectItem value="compliance">Compliance</SelectItem>
                </SelectContent>
              </Select>
              <Select value={timePeriod} onValueChange={setTimePeriod}>
                <SelectTrigger className="w-[180px]">
                  <SelectValue placeholder="Time Period" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Periods</SelectItem>
                  <SelectItem value="q4-2024">Q4 2024</SelectItem>
                  <SelectItem value="q3-2024">Q3 2024</SelectItem>
                  <SelectItem value="annual-2024">Annual 2024</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <Button>
              <Calendar className="mr-2 h-4 w-4" />
              Generate New Report
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Reports Grid */}
      <div className="space-y-4">
        {filteredReports.map((report) => (
          <Card key={report.id} className="transition-all hover:shadow-lg">
            <CardHeader>
              <div className="flex items-start justify-between">
                <div className="flex items-start gap-4">
                  <div
                    className={`flex items-center justify-center w-12 h-12 rounded-lg bg-muted ${getTypeColor(report.type)}`}
                  >
                    {getReportIcon(report.type)}
                  </div>
                  <div className="space-y-1">
                    <CardTitle className="text-lg">{report.title}</CardTitle>
                    <CardDescription>
                      Generated on {formatDate(report.generatedAt)} • {report.size}
                    </CardDescription>
                    <div className="flex items-center gap-2 mt-2">
                      <Badge variant="outline" className="capitalize">
                        {report.type}
                      </Badge>
                      <Badge variant="secondary">{report.period}</Badge>
                    </div>
                  </div>
                </div>
                <Button size="sm">
                  <Download className="mr-2 h-4 w-4" />
                  Download
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-3 gap-4 p-4 rounded-lg bg-muted/30">
                <div className="space-y-1">
                  <p className="text-sm text-muted-foreground">Critical Threats</p>
                  <p className="text-2xl font-bold">{report.highlights.criticalThreats}</p>
                </div>
                <div className="space-y-1">
                  <p className="text-sm text-muted-foreground">Incidents Resolved</p>
                  <p className="text-2xl font-bold">{report.highlights.incidentsResolved}</p>
                </div>
                <div className="space-y-1">
                  <p className="text-sm text-muted-foreground">Risk Reduction</p>
                  <p className="text-2xl font-bold text-success">{report.highlights.riskReduction}%</p>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Empty State */}
      {filteredReports.length === 0 && (
        <Card>
          <CardContent className="flex flex-col items-center justify-center py-12">
            <FileText className="h-12 w-12 text-muted-foreground mb-4" />
            <p className="text-lg font-medium mb-2">No reports found</p>
            <p className="text-sm text-muted-foreground mb-4">Try adjusting your filters or generate a new report</p>
            <Button>Generate Report</Button>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
