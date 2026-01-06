'use client';

import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { 
  ShieldAlert, 
  Activity, 
  Globe, 
  AlertTriangle, 
  TrendingUp, 
  Clock,
  Eye,
  Download,
  Filter,
  Search
} from 'lucide-react';

interface ThreatIntel {
  id: string;
  indicator: string;
  type: string;
  riskScore: number;
  source: string;
  lastSeen: string;
  status: 'active' | 'inactive' | 'investigating';
  description: string;
}

interface ThreatFeed {
  id: string;
  name: string;
  source: string;
  lastUpdate: string;
  totalIndicators: number;
  newIndicators: number;
  reliability: number;
}

const ThreatIntelligenceDashboard = () => {
  const [threatIntel, setThreatIntel] = useState<ThreatIntel[]>([]);
  const [threatFeeds, setThreatFeeds] = useState<ThreatFeed[]>([]);
  const [selectedFeed, setSelectedFeed] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [isLoading, setIsLoading] = useState(true);

  // Mock data for threat intelligence
  useEffect(() => {
    // Simulate API call
    setTimeout(() => {
      setThreatIntel([
        {
          id: '1',
          indicator: '192.168.1.100',
          type: 'IP Address',
          riskScore: 95,
          source: 'Dark Web Monitoring',
          lastSeen: '2023-06-15T10:30:00Z',
          status: 'active',
          description: 'C2 server associated with APT28'
        },
        {
          id: '2',
          indicator: 'malware.exe',
          type: 'File Hash',
          riskScore: 90,
          source: 'Sandbox Analysis',
          lastSeen: '2023-06-14T14:22:00Z',
          status: 'investigating',
          description: 'Suspicious executable with multiple malicious signatures'
        },
        {
          id: '3',
          indicator: 'phishing@evil.com',
          type: 'Email',
          riskScore: 85,
          source: 'Email Gateway',
          lastSeen: '2023-06-13T09:15:00Z',
          status: 'active',
          description: 'Domain used in spear phishing campaign'
        },
        {
          id: '4',
          indicator: 'evil.com',
          type: 'Domain',
          riskScore: 80,
          source: 'DNS Monitoring',
          lastSeen: '2023-06-12T16:45:00Z',
          status: 'inactive',
          description: 'Suspicious domain hosting malware'
        },
        {
          id: '5',
          indicator: '10.0.0.50',
          type: 'IP Address',
          riskScore: 75,
          source: 'Network Logs',
          lastSeen: '2023-06-11T11:20:00Z',
          status: 'active',
          description: 'Internal IP communicating with known malicious domain'
        }
      ]);

      setThreatFeeds([
        {
          id: 'feed1',
          name: 'Dark Web Intelligence',
          source: 'DarkOwl',
          lastUpdate: '2023-06-15T08:00:00Z',
          totalIndicators: 1245,
          newIndicators: 42,
          reliability: 95
        },
        {
          id: 'feed2',
          name: 'Global Threat Feed',
          source: 'AlienVault OTX',
          lastUpdate: '2023-06-15T07:30:00Z',
          totalIndicators: 8765,
          newIndicators: 128,
          reliability: 88
        },
        {
          id: 'feed3',
          name: 'Sandbox Analysis',
          source: 'Cuckoo Sandbox',
          lastUpdate: '2023-06-15T06:45:00Z',
          totalIndicators: 3421,
          newIndicators: 19,
          reliability: 92
        },
        {
          id: 'feed4',
          name: 'Internal Intelligence',
          source: 'SOC Team',
          lastUpdate: '2023-06-15T05:20:00Z',
          totalIndicators: 567,
          newIndicators: 8,
          reliability: 98
        }
      ]);

      setIsLoading(false);
    }, 1000);
  }, []);

  const filteredThreatIntel = threatIntel.filter(item => 
    item.indicator.toLowerCase().includes(searchTerm.toLowerCase()) ||
    item.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
    item.type.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return 'bg-red-500';
      case 'investigating': return 'bg-yellow-500';
      case 'inactive': return 'bg-green-500';
      default: return 'bg-gray-500';
    }
  };

  const getRiskColor = (score: number) => {
    if (score >= 90) return 'text-red-500';
    if (score >= 70) return 'text-orange-500';
    if (score >= 50) return 'text-yellow-500';
    return 'text-green-500';
  };

  const getRiskBgColor = (score: number) => {
    if (score >= 90) return 'bg-red-500';
    if (score >= 70) return 'bg-orange-500';
    if (score >= 50) return 'bg-yellow-500';
    return 'bg-green-500';
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold tracking-tight">Threat Intelligence Dashboard</h2>
          <p className="text-muted-foreground">
            Real-time threat intelligence from multiple sources with risk scoring
          </p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" size="sm">
            <Filter className="h-4 w-4 mr-2" />
            Filter
          </Button>
          <Button size="sm">
            <Download className="h-4 w-4 mr-2" />
            Export Report
          </Button>
        </div>
      </div>

      {/* Stats Overview */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="bg-gradient-to-br from-red-500/10 to-red-600/10 border-red-500/20">
          <CardHeader className="pb-2">
            <CardDescription className="text-red-500">Critical Threats</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">12</div>
            <div className="text-xs text-muted-foreground flex items-center">
              <TrendingUp className="h-3 w-3 mr-1" />
              3 new in 24h
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-orange-500/10 to-orange-600/10 border-orange-500/20">
          <CardHeader className="pb-2">
            <CardDescription className="text-orange-500">High-Risk Indicators</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">47</div>
            <div className="text-xs text-muted-foreground flex items-center">
              <TrendingUp className="h-3 w-3 mr-1" />
              8 new in 24h
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-blue-500/10 to-blue-600/10 border-blue-500/20">
          <CardHeader className="pb-2">
            <CardDescription className="text-blue-500">Active Threat Feeds</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">24</div>
            <div className="text-xs text-muted-foreground">Total sources</div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-green-500/10 to-green-600/10 border-green-500/20">
          <CardHeader className="pb-2">
            <CardDescription className="text-green-500">Threats Blocked</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">1,245</div>
            <div className="text-xs text-muted-foreground flex items-center">
              <TrendingUp className="h-3 w-3 mr-1" />
              12% increase
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Threat Feeds */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle>Threat Intelligence Feeds</CardTitle>
              <CardDescription>Real-time feeds from multiple threat intelligence sources</CardDescription>
            </div>
            <Badge variant="secondary" className="bg-blue-500/10 text-blue-500">
              {threatFeeds.length} active feeds
            </Badge>
          </div>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {threatFeeds.map((feed) => (
              <Card 
                key={feed.id} 
                className={`cursor-pointer transition-all hover:shadow-lg ${
                  selectedFeed === feed.id ? 'ring-2 ring-blue-500' : ''
                }`}
                onClick={() => setSelectedFeed(feed.id === selectedFeed ? null : feed.id)}
              >
                <CardHeader className="pb-3">
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-sm font-medium">{feed.name}</CardTitle>
                    <Badge 
                      variant="outline" 
                      className={`text-xs ${feed.reliability >= 90 ? 'text-green-500 border-green-500' : 'text-yellow-500 border-yellow-500'}`}
                    >
                      {feed.reliability}%
                    </Badge>
                  </div>
                  <div className="text-xs text-muted-foreground">{feed.source}</div>
                </CardHeader>
                <CardContent className="space-y-2">
                  <div className="flex items-center text-sm">
                    <Activity className="h-4 w-4 mr-2 text-muted-foreground" />
                    <span>{feed.totalIndicators} indicators</span>
                  </div>
                  <div className="flex items-center text-sm">
                    <AlertTriangle className="h-4 w-4 mr-2 text-muted-foreground" />
                    <span className="text-red-500">{feed.newIndicators} new</span>
                  </div>
                  <div className="flex items-center text-sm">
                    <Clock className="h-4 w-4 mr-2 text-muted-foreground" />
                    <span>Updated {new Date(feed.lastUpdate).toLocaleTimeString()}</span>
                  </div>
                  <div className="pt-2">
                    <div className="flex justify-between text-xs text-muted-foreground mb-1">
                      <span>Reliability</span>
                      <span>{feed.reliability}%</span>
                    </div>
                    <Progress value={feed.reliability} className="h-1.5" />
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Threat Indicators */}
      <Card>
        <CardHeader>
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div>
              <CardTitle>Threat Indicators</CardTitle>
              <CardDescription>Indicators of compromise with risk scores</CardDescription>
            </div>
            <div className="flex gap-2">
              <div className="relative">
                <Search className="absolute left-2 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <input
                  type="text"
                  placeholder="Search indicators..."
                  className="pl-8 pr-4 py-2 border rounded-md text-sm w-full md:w-64"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
              <Button size="sm">
                <Eye className="h-4 w-4 mr-2" />
                View All
              </Button>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          {isLoading ? (
            <div className="flex items-center justify-center h-64">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-500"></div>
            </div>
          ) : (
            <div className="space-y-4">
              {filteredThreatIntel.length === 0 ? (
                <div className="text-center py-8 text-muted-foreground">
                  No threat indicators match your search
                </div>
              ) : (
                filteredThreatIntel.map((item) => (
                  <Card key={item.id} className="hover:shadow-md transition-shadow">
                    <CardContent className="p-4">
                      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                        <div className="flex items-start gap-4">
                          <div className={`w-3 h-3 rounded-full mt-1.5 ${getStatusColor(item.status)}`}></div>
                          <div>
                            <div className="flex items-center gap-2">
                              <h3 className="font-semibold">{item.indicator}</h3>
                              <Badge variant="outline">{item.type}</Badge>
                              <Badge className={`${getRiskBgColor(item.riskScore)} text-white`}>
                                Risk: {item.riskScore}
                              </Badge>
                            </div>
                            <p className="text-sm text-muted-foreground mt-1">{item.description}</p>
                            <div className="flex items-center gap-4 mt-2 text-xs text-muted-foreground">
                              <span className="flex items-center">
                                <Globe className="h-3 w-3 mr-1" />
                                {item.source}
                              </span>
                              <span className="flex items-center">
                                <Clock className="h-3 w-3 mr-1" />
                                Last seen {new Date(item.lastSeen).toLocaleString()}
                              </span>
                            </div>
                          </div>
                        </div>
                        <div className="flex gap-2">
                          <Button variant="outline" size="sm">
                            <ShieldAlert className="h-4 w-4 mr-2" />
                            Block
                          </Button>
                          <Button variant="outline" size="sm">
                            <Eye className="h-4 w-4 mr-2" />
                            Details
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))
              )}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
};

export default ThreatIntelligenceDashboard;