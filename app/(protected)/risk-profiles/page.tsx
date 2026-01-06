"use client"

import * as React from "react"
import { AlertTriangle, Search, ChevronRight, TrendingUp, TrendingDown, Activity, Clock, Shield, Users, BarChart3, Calendar, Target, User, Eye, Download, Filter } from "lucide-react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { getRiskProfiles, type RiskProfile } from "@/lib/mock-data"
import { cn } from "@/lib/utils"
import { Suspense } from "react"
import { HumanRiskTwin } from "@/components/human-risk-twin"
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, LineChart, Line } from "recharts"

function RiskProfilesContent() {
  const [profiles] = React.useState<RiskProfile[]>(getRiskProfiles())
  const [searchQuery, setSearchQuery] = React.useState("")
  const [selectedProfile, setSelectedProfile] = React.useState<RiskProfile | null>(null)
  const [showRiskTwin, setShowRiskTwin] = React.useState(false)
  const [timeRange, setTimeRange] = React.useState<'week' | 'month' | 'quarter'>('month')

  const filteredProfiles = React.useMemo(() => {
    return profiles.filter(
      (profile) =>
        searchQuery === "" ||
        profile.userName.toLowerCase().includes(searchQuery.toLowerCase()) ||
        profile.email.toLowerCase().includes(searchQuery.toLowerCase()),
    )
  }, [profiles, searchQuery])

  const getRiskLevelColor = (level: RiskProfile["riskLevel"]) => {
    switch (level) {
      case "critical":
        return "bg-destructive text-destructive-foreground"
      case "high":
        return "bg-warning text-warning-foreground"
      case "medium":
        return "bg-primary text-primary-foreground"
      case "low":
        return "bg-success text-success-foreground"
    }
  }

  const getInitials = (name: string) => {
    return name
      .split(" ")
      .map((n) => n[0])
      .join("")
      .toUpperCase()
  }

  // Generate mock behavior data for charts
  const generateBehaviorData = (profile: RiskProfile) => {
    const data = [];
    const baseRisk = profile.riskScore;
    
    for (let i = 0; i < 30; i++) {
      const date = new Date();
      date.setDate(date.getDate() - (29 - i));
      
      // Simulate risk fluctuations
      const fluctuation = (Math.random() - 0.5) * 20;
      const risk = Math.max(0, Math.min(100, baseRisk + fluctuation));
      
      // Simulate activity
      const activity = Math.max(0, Math.min(100, 50 + (Math.random() * 40) + (risk * 0.3)));
      
      data.push({
        date: date.toISOString().split('T')[0],
        risk: Math.round(risk),
        activity: Math.round(activity),
        anomalies: Math.floor(Math.random() * 5)
      });
    }
    
    return data;
  };

  const generateDepartmentData = () => {
    return [
      { name: 'IT', risk: 65 },
      { name: 'Finance', risk: 45 },
      { name: 'HR', risk: 30 },
      { name: 'Sales', risk: 50 },
      { name: 'Operations', risk: 40 },
    ];
  };

  const generateAnomalyData = () => {
    return [
      { name: 'Data Access', value: 35 },
      { name: 'Login Patterns', value: 25 },
      { name: 'Email Activity', value: 20 },
      { name: 'File Transfer', value: 15 },
      { name: 'Network Behavior', value: 5 },
    ];
  };

  const calculateRiskTrend = (profile: RiskProfile) => {
    const data = generateBehaviorData(profile);
    const firstHalf = data.slice(0, 15).reduce((sum, item) => sum + item.risk, 0) / 15;
    const secondHalf = data.slice(15).reduce((sum, item) => sum + item.risk, 0) / 15;
    
    return secondHalf > firstHalf + 5 ? 'increasing' : 
           secondHalf < firstHalf - 5 ? 'decreasing' : 'stable';
  };

  const getRiskTrendIcon = (profile: RiskProfile) => {
    const trend = calculateRiskTrend(profile);
    
    if (trend === 'increasing') {
      return <TrendingUp className="h-4 w-4 text-red-500" />;
    } else if (trend === 'decreasing') {
      return <TrendingDown className="h-4 w-4 text-green-500" />;
    } else {
      return <Activity className="h-4 w-4 text-yellow-500" />;
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="space-y-2">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">Risk Profiles</h1>
            <p className="text-muted-foreground">Advanced behavioral analytics and insider threat detection</p>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" size="sm">
              <Download className="h-4 w-4 mr-2" />
              Export
            </Button>
            <Button variant="outline" size="sm">
              <Filter className="h-4 w-4 mr-2" />
              Filter
            </Button>
          </div>
        </div>
      </div>

      {/* Stats Overview */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="bg-gradient-to-br from-red-500/10 to-red-600/10 border-red-500/20">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-red-500 font-medium">Critical Risk</p>
                <p className="text-2xl font-bold">{profiles.filter(p => p.riskLevel === 'critical').length}</p>
              </div>
              <AlertTriangle className="h-8 w-8 text-red-500" />
            </div>
          </CardContent>
        </Card>
        
        <Card className="bg-gradient-to-br from-orange-500/10 to-orange-600/10 border-orange-500/20">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-orange-500 font-medium">High Risk</p>
                <p className="text-2xl font-bold">{profiles.filter(p => p.riskLevel === 'high').length}</p>
              </div>
              <Shield className="h-8 w-8 text-orange-500" />
            </div>
          </CardContent>
        </Card>
        
        <Card className="bg-gradient-to-br from-blue-500/10 to-blue-600/10 border-blue-500/20">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-blue-500 font-medium">Total Users</p>
                <p className="text-2xl font-bold">{profiles.length}</p>
              </div>
              <Users className="h-8 w-8 text-blue-500" />
            </div>
          </CardContent>
        </Card>
        
        <Card className="bg-gradient-to-br from-purple-500/10 to-purple-600/10 border-purple-500/20">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-purple-500 font-medium">Avg. Risk Score</p>
                <p className="text-2xl font-bold">{Math.round(profiles.reduce((sum, p) => sum + p.riskScore, 0) / profiles.length)}</p>
              </div>
              <BarChart3 className="h-8 w-8 text-purple-500" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Search and Filters */}
      <Card>
        <CardContent className="p-4">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search users by name or email..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-9"
              />
            </div>
            <div className="flex gap-2">
              <Button 
                variant={timeRange === 'week' ? 'default' : 'outline'} 
                size="sm"
                onClick={() => setTimeRange('week')}
              >
                Week
              </Button>
              <Button 
                variant={timeRange === 'month' ? 'default' : 'outline'} 
                size="sm"
                onClick={() => setTimeRange('month')}
              >
                Month
              </Button>
              <Button 
                variant={timeRange === 'quarter' ? 'default' : 'outline'} 
                size="sm"
                onClick={() => setTimeRange('quarter')}
              >
                Quarter
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Department Risk Distribution Chart */}
      <Card>
        <CardHeader>
          <CardTitle>Department Risk Distribution</CardTitle>
          <CardDescription>Visual representation of risk levels across departments</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={generateDepartmentData()}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="risk" fill="#ef4444" name="Risk Score" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </CardContent>
      </Card>

      {/* Anomaly Type Distribution Chart */}
      <Card>
        <CardHeader>
          <CardTitle>Anomaly Type Distribution</CardTitle>
          <CardDescription>Breakdown of detected anomaly types across the organization</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={generateAnomalyData()}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="value" fill="#f59e0b" name="Anomaly Count" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </CardContent>
      </Card>

      {/* Profiles Grid */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {filteredProfiles.map((profile) => (
          <Card
            key={profile.id}
            className="cursor-pointer transition-all hover:shadow-lg hover:border-primary/50"
            onClick={() => setSelectedProfile(profile)}
          >
            <CardHeader>
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3">
                  <Avatar className="w-12 h-12">
                    <AvatarFallback className={cn("text-sm font-semibold", getRiskLevelColor(profile.riskLevel))}>
                      {getInitials(profile.userName)}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <CardTitle className="text-base">{profile.userName}</CardTitle>
                    <CardDescription className="text-xs">{profile.department}</CardDescription>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <div className="flex items-center gap-1">
                    {getRiskTrendIcon(profile)}
                  </div>
                  <Badge variant="outline" className={cn("capitalize", getRiskLevelColor(profile.riskLevel))}>
                    {profile.riskLevel}
                  </Badge>
                </div>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              {/* Risk Score */}
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium">Risk Score</span>
                  <span className="text-2xl font-bold">{profile.riskScore}</span>
                </div>
                <Progress value={profile.riskScore} className="h-2" />
              </div>

              {/* Behavior Trend Visualization */}
              <div>
                <div className="flex items-center justify-between mb-1">
                  <span className="text-sm text-muted-foreground">Behavior Trend</span>
                </div>
                <div className="h-16">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={generateBehaviorData(profile).slice(-7)}>
                      <defs>
                        <linearGradient id={`colorRisk-${profile.id}`} x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#ef4444" stopOpacity={0.8}/>
                          <stop offset="95%" stopColor="#ef4444" stopOpacity={0.1}/>
                        </linearGradient>
                      </defs>
                      <Area type="monotone" dataKey="risk" stroke="#ef4444" fill={`url(#colorRisk-${profile.id})`} />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-2 gap-3 text-sm">
                <div className="space-y-1">
                  <p className="text-muted-foreground flex items-center gap-1">
                    <AlertTriangle className="h-3 w-3" />
                    Anomalies
                  </p>
                  <p className="font-semibold">{profile.anomalyCount}</p>
                </div>
                <div className="space-y-1">
                  <p className="text-muted-foreground flex items-center gap-1">
                    <Clock className="h-3 w-3" />
                    Last Activity
                  </p>
                  <p className="font-semibold text-xs">{profile.lastActivity}</p>
                </div>
              </div>

              {/* Flags */}
              <div className="flex flex-wrap gap-1">
                {profile.flags.slice(0, 2).map((flag) => (
                  <Badge key={flag} variant="secondary" className="text-xs capitalize">
                    {flag.replace("-", " ")}
                  </Badge>
                ))}
                {profile.flags.length > 2 && (
                  <Badge variant="secondary" className="text-xs">
                    +{profile.flags.length - 2}
                  </Badge>
                )}
              </div>

              <Button variant="outline" className="w-full bg-transparent" size="sm">
                <Eye className="h-4 w-4 mr-2" />
                View Details
                <ChevronRight className="ml-1 h-3 w-3" />
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Detailed View Modal/Sheet */}
      {selectedProfile && (
        <Card className="mt-6 border-2 border-primary">
          <CardHeader>
            <div className="flex items-start justify-between">
              <div className="space-y-1">
                <CardTitle className="text-2xl">{selectedProfile.userName}</CardTitle>
                <CardDescription>{selectedProfile.email}</CardDescription>
              </div>
              <Button variant="ghost" size="sm" onClick={() => setSelectedProfile(null)}>
                Close
              </Button>
            </div>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* Overview Stats */}
            <div className="grid gap-4 md:grid-cols-4">
              <div className="space-y-2">
                <p className="text-sm text-muted-foreground">Risk Level</p>
                <Badge className={cn("capitalize", getRiskLevelColor(selectedProfile.riskLevel))}>
                  {selectedProfile.riskLevel}
                </Badge>
              </div>
              <div className="space-y-2">
                <p className="text-sm text-muted-foreground">Risk Score</p>
                <p className="text-2xl font-bold">{selectedProfile.riskScore}</p>
              </div>
              <div className="space-y-2">
                <p className="text-sm text-muted-foreground">Department</p>
                <p className="font-medium">{selectedProfile.department}</p>
              </div>
              <div className="space-y-2">
                <p className="text-sm text-muted-foreground">Anomalies</p>
                <p className="text-2xl font-bold">{selectedProfile.anomalyCount}</p>
              </div>
            </div>

            {/* Risk Behavior Over Time Chart */}
            <div>
              <h3 className="text-lg font-semibold mb-4">Risk Behavior Over Time</h3>
              <div className="h-72">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={generateBehaviorData(selectedProfile)}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="date" />
                    <YAxis />
                    <Tooltip />
                    <Line type="monotone" dataKey="risk" stroke="#ef4444" name="Risk Score" strokeWidth={2} />
                    <Line type="monotone" dataKey="activity" stroke="#3b82f6" name="Activity Level" strokeWidth={2} />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Behavior Trends */}
            <div>
              <h3 className="text-lg font-semibold mb-4">Behavior Analysis</h3>
              <div className="space-y-3">
                <div>
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-sm font-medium">Data Access Patterns</span>
                    <span className="text-sm text-muted-foreground">{selectedProfile.behaviorTrends.dataAccess}%</span>
                  </div>
                  <Progress value={selectedProfile.behaviorTrends.dataAccess} className="h-2" />
                </div>
                <div>
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-sm font-medium">Login Behavior</span>
                    <span className="text-sm text-muted-foreground">
                      {selectedProfile.behaviorTrends.loginPatterns}%
                    </span>
                  </div>
                  <Progress value={selectedProfile.behaviorTrends.loginPatterns} className="h-2" />
                </div>
                <div>
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-sm font-medium">Email Activity</span>
                    <span className="text-sm text-muted-foreground">
                      {selectedProfile.behaviorTrends.emailActivity}%
                    </span>
                  </div>
                  <Progress value={selectedProfile.behaviorTrends.emailActivity} className="h-2" />
                </div>
                <div>
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-sm font-medium">File Transfer Patterns</span>
                    <span className="text-sm text-muted-foreground">
                      {selectedProfile.behaviorTrends.fileTransfer}%
                    </span>
                  </div>
                  <Progress value={selectedProfile.behaviorTrends.fileTransfer} className="h-2" />
                </div>
              </div>
            </div>

            {/* Risk Flags */}
            <div>
              <h3 className="text-lg font-semibold mb-4">Active Risk Flags</h3>
              <div className="space-y-2">
                {selectedProfile.flags.map((flag) => (
                  <div key={flag} className="flex items-center gap-2 p-3 rounded-lg bg-muted/50 border">
                    <AlertTriangle className="h-4 w-4 text-warning shrink-0" />
                    <span className="text-sm font-medium capitalize">{flag.replace("-", " ")}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Human Risk Digital Twin */}
            <div>
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold">Human Risk Digital Twin</h3>
                <Button 
                  variant="outline" 
                  size="sm" 
                  onClick={() => setShowRiskTwin(!showRiskTwin)}
                >
                  {showRiskTwin ? "Hide" : "Show"} Analysis
                </Button>
              </div>
              {showRiskTwin && (
                <div className="mt-4">
                  <HumanRiskTwin userId={selectedProfile.id} />
                </div>
              )}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  )
}

export default function RiskProfilesPage() {
  return (
    <Suspense fallback={null}>
      <RiskProfilesContent />
    </Suspense>
  )
}