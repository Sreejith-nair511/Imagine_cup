"use client"

import * as React from "react"
import { Shield, Database, Users, Zap } from "lucide-react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { useAuth } from "@/components/auth-provider"
import { Badge } from "@/components/ui/badge"
import { useTheme } from "next-themes"

export default function SettingsPage() {
  const { user } = useAuth()
  const { theme, setTheme } = useTheme()
  const [notificationsEnabled, setNotificationsEnabled] = React.useState(true)
  const [emailAlerts, setEmailAlerts] = React.useState(true)
  const [slackIntegration, setSlackIntegration] = React.useState(false)
  const [zeroTrustMode, setZeroTrustMode] = React.useState(true)
  const [autoBlockThreats, setAutoBlockThreats] = React.useState(false)

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="space-y-2">
        <h1 className="text-3xl font-bold tracking-tight">Settings</h1>
        <p className="text-muted-foreground">Manage your security platform configuration and integrations</p>
      </div>

      <Tabs defaultValue="general" className="space-y-6">
        <TabsList>
          <TabsTrigger value="general">General</TabsTrigger>
          <TabsTrigger value="security">Security</TabsTrigger>
          <TabsTrigger value="notifications">Notifications</TabsTrigger>
          <TabsTrigger value="integrations">Integrations</TabsTrigger>
          <TabsTrigger value="team">Team</TabsTrigger>
        </TabsList>

        {/* General Settings */}
        <TabsContent value="general" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Appearance</CardTitle>
              <CardDescription>Customize the look and feel of your dashboard</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="theme">Theme</Label>
                <Select value={theme} onValueChange={setTheme}>
                  <SelectTrigger id="theme" className="w-full">
                    <SelectValue placeholder="Select theme" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="light">Light</SelectItem>
                    <SelectItem value="dark">Dark</SelectItem>
                    <SelectItem value="system">System</SelectItem>
                  </SelectContent>
                </Select>
                <p className="text-sm text-muted-foreground">Choose your preferred color scheme</p>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Profile Information</CardTitle>
              <CardDescription>Update your personal details</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="name">Full Name</Label>
                <Input id="name" defaultValue={user?.name} />
              </div>
              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <Input id="email" type="email" defaultValue={user?.email} />
              </div>
              <div className="space-y-2">
                <Label htmlFor="role">Role</Label>
                <Input id="role" defaultValue={user?.role} disabled />
              </div>
              <Button>Save Changes</Button>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Security Settings */}
        <TabsContent value="security" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Shield className="h-5 w-5 text-primary" />
                Zero Trust Configuration
              </CardTitle>
              <CardDescription>Configure Zero Trust security policies for your organization</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="flex items-center justify-between">
                <div className="space-y-1">
                  <Label htmlFor="zero-trust">Zero Trust Mode</Label>
                  <p className="text-sm text-muted-foreground">
                    Enforce strict authentication and authorization for all access
                  </p>
                </div>
                <Switch id="zero-trust" checked={zeroTrustMode} onCheckedChange={setZeroTrustMode} />
              </div>

              <div className="flex items-center justify-between">
                <div className="space-y-1">
                  <Label htmlFor="auto-block">Auto-block Critical Threats</Label>
                  <p className="text-sm text-muted-foreground">
                    Automatically block users when critical threats are detected
                  </p>
                </div>
                <Switch id="auto-block" checked={autoBlockThreats} onCheckedChange={setAutoBlockThreats} />
              </div>

              <div className="space-y-2">
                <Label htmlFor="mfa">Multi-Factor Authentication</Label>
                <div className="flex items-center gap-2">
                  <Badge variant="outline" className="bg-success/10 text-success border-success">
                    Enabled
                  </Badge>
                  <Button variant="outline" size="sm" className="bg-transparent">
                    Configure
                  </Button>
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="session">Session Timeout</Label>
                <Select defaultValue="30">
                  <SelectTrigger id="session">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="15">15 minutes</SelectItem>
                    <SelectItem value="30">30 minutes</SelectItem>
                    <SelectItem value="60">1 hour</SelectItem>
                    <SelectItem value="480">8 hours</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Password & Authentication</CardTitle>
              <CardDescription>Manage your authentication credentials</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="current-password">Current Password</Label>
                <Input id="current-password" type="password" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="new-password">New Password</Label>
                <Input id="new-password" type="password" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="confirm-password">Confirm New Password</Label>
                <Input id="confirm-password" type="password" />
              </div>
              <Button>Update Password</Button>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Notifications Settings */}
        <TabsContent value="notifications" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Notification Preferences</CardTitle>
              <CardDescription>Configure how you receive security alerts</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="flex items-center justify-between">
                <div className="space-y-1">
                  <Label htmlFor="notifications">Push Notifications</Label>
                  <p className="text-sm text-muted-foreground">Receive real-time alerts in your browser</p>
                </div>
                <Switch id="notifications" checked={notificationsEnabled} onCheckedChange={setNotificationsEnabled} />
              </div>

              <div className="flex items-center justify-between">
                <div className="space-y-1">
                  <Label htmlFor="email-alerts">Email Alerts</Label>
                  <p className="text-sm text-muted-foreground">Get critical alerts via email</p>
                </div>
                <Switch id="email-alerts" checked={emailAlerts} onCheckedChange={setEmailAlerts} />
              </div>

              <div className="space-y-2">
                <Label htmlFor="alert-threshold">Alert Threshold</Label>
                <Select defaultValue="high">
                  <SelectTrigger id="alert-threshold">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Incidents</SelectItem>
                    <SelectItem value="medium">Medium & Above</SelectItem>
                    <SelectItem value="high">High & Critical Only</SelectItem>
                    <SelectItem value="critical">Critical Only</SelectItem>
                  </SelectContent>
                </Select>
                <p className="text-sm text-muted-foreground">Minimum severity level for notifications</p>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Integrations Settings */}
        <TabsContent value="integrations" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Connected Integrations</CardTitle>
              <CardDescription>Manage third-party integrations and data sources</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between p-4 border rounded-lg">
                <div className="flex items-center gap-3">
                  <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-primary/10">
                    <Zap className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <p className="font-medium">Slack</p>
                    <p className="text-sm text-muted-foreground">Send alerts to Slack channels</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Switch checked={slackIntegration} onCheckedChange={setSlackIntegration} />
                  {slackIntegration && (
                    <Badge variant="outline" className="bg-success/10 text-success border-success">
                      Connected
                    </Badge>
                  )}
                </div>
              </div>

              <div className="flex items-center justify-between p-4 border rounded-lg">
                <div className="flex items-center gap-3">
                  <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-warning/10">
                    <Database className="h-5 w-5 text-warning" />
                  </div>
                  <div>
                    <p className="font-medium">Microsoft Sentinel</p>
                    <p className="text-sm text-muted-foreground">Sync with Azure Sentinel SIEM</p>
                  </div>
                </div>
                <Button variant="outline" className="bg-transparent">
                  Connect
                </Button>
              </div>

              <div className="flex items-center justify-between p-4 border rounded-lg">
                <div className="flex items-center gap-3">
                  <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-destructive/10">
                    <Shield className="h-5 w-5 text-destructive" />
                  </div>
                  <div>
                    <p className="font-medium">Azure Active Directory</p>
                    <p className="text-sm text-muted-foreground">User authentication and identity management</p>
                  </div>
                </div>
                <Badge variant="outline" className="bg-success/10 text-success border-success">
                  Connected
                </Badge>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Team Settings */}
        <TabsContent value="team" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Team Management</CardTitle>
              <CardDescription>Manage team members and their access levels</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium">Total Team Members</p>
                  <p className="text-sm text-muted-foreground">Active users in your organization</p>
                </div>
                <p className="text-2xl font-bold">12</p>
              </div>

              <div className="space-y-2">
                {user?.role === "admin" ? (
                  <>
                    <Button className="w-full">
                      <Users className="mr-2 h-4 w-4" />
                      Invite Team Member
                    </Button>
                    <Button variant="outline" className="w-full bg-transparent">
                      Manage Roles & Permissions
                    </Button>
                  </>
                ) : (
                  <div className="p-4 rounded-lg bg-muted border">
                    <p className="text-sm text-muted-foreground">
                      Only administrators can manage team members. Contact your admin to request access changes.
                    </p>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
