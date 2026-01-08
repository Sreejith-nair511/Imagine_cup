"use client"

import * as React from "react"
import { useRouter } from "next/navigation"
import { Shield } from "lucide-react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { useAuth } from "@/components/auth-provider"
import { User } from "@/lib/auth"

export default function LoginPage() {
  const router = useRouter()
  const { user, setUser } = useAuth()

  React.useEffect(() => {
    // Set a default demo user and redirect to dashboard
    const defaultUser: User = {
      id: "demo-user",
      name: "Demo User",
      email: "demo@sentinelai.com",
      role: "analyst"
    };
    setUser(defaultUser);
    router.push("/dashboard");
  }, [setUser, router]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-background px-4">
      <div className="w-full max-w-md space-y-8">
        <div className="flex flex-col items-center space-y-4">
          <div className="flex items-center justify-center w-16 h-16 rounded-xl bg-primary/10">
            <Shield className="w-8 h-8 text-primary" />
          </div>
          <div className="space-y-2 text-center">
            <h1 className="text-3xl font-bold tracking-tight">SentinelAI</h1>
            <p className="text-muted-foreground">Enterprise Security Platform</p>
          </div>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Access Granted</CardTitle>
            <CardDescription>Redirecting to your security dashboard</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex flex-col items-center py-8">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mb-4"></div>
              <p className="text-muted-foreground">Loading your security dashboard...</p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}