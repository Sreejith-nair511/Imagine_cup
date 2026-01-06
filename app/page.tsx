"use client"

import { useEffect } from "react"
import { useRouter } from "next/navigation"
import { Shield, ArrowRight, Zap, ShieldCheck, Users, Lock, Eye, Target, TrendingUp } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

export default function HomePage() {
  const router = useRouter()

  useEffect(() => {
    // Check if we're in the browser before accessing localStorage
    if (typeof window !== "undefined") {
      const userJson = localStorage.getItem("sentinelai_user")
      if (userJson) {
        router.push("/dashboard")
      }
    }
  }, [router])

  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-muted">
      {/* Hero Section */}
      <section className="py-20 md:py-32">
        <div className="container px-4 md:px-6 text-center max-w-4xl mx-auto">
          <div className="inline-flex items-center rounded-lg bg-muted px-3 py-1 text-sm font-medium mb-6">
            <Lock className="mr-2 h-4 w-4" />
            AI-Powered Cybersecurity Platform
          </div>
          <h1 className="text-4xl md:text-6xl font-bold tracking-tight mb-6">
            Next-Gen <span className="text-primary">Cybersecurity</span> with AI
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground mb-10 max-w-2xl mx-auto">
            SentinelAI leverages artificial intelligence and behavioral analytics to detect insider threats and social engineering attacks in real-time, protecting your organization before damage occurs.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button 
              size="lg" 
              className="px-8 py-6 text-base rounded-lg shadow-lg hover:shadow-xl transition-all duration-300"
              onClick={() => router.push('/login')}
            >
              Get Started
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
            <Button 
              variant="outline" 
              size="lg" 
              className="px-8 py-6 text-base rounded-lg"
              onClick={() => router.push('/dashboard')}
            >
              Live Demo
            </Button>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-card">
        <div className="container px-4 md:px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Advanced Security Capabilities</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Cutting-edge AI technology designed to protect your organization from evolving threats
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            <Card className="border-0 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
              <CardHeader>
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                  <Zap className="h-6 w-6 text-primary" />
                </div>
                <CardTitle>Real-time Threat Detection</CardTitle>
                <CardDescription>
                  Advanced AI algorithms monitor user behavior patterns in real-time to identify potential threats.
                </CardDescription>
              </CardHeader>
            </Card>
            
            <Card className="border-0 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
              <CardHeader>
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                  <Eye className="h-6 w-6 text-primary" />
                </div>
                <CardTitle>Behavioral Analytics</CardTitle>
                <CardDescription>
                  Deep learning models establish baselines for normal behavior and flag anomalies.
                </CardDescription>
              </CardHeader>
            </Card>
            
            <Card className="border-0 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
              <CardHeader>
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                  <Target className="h-6 w-6 text-primary" />
                </div>
                <CardTitle>Autonomous Response</CardTitle>
                <CardDescription>
                  Automated countermeasures to neutralize threats before they can cause damage.
                </CardDescription>
              </CardHeader>
            </Card>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20">
        <div className="container px-4 md:px-6">
          <div className="grid md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-4xl md:text-5xl font-bold text-primary mb-2">94.7%</div>
              <div className="text-muted-foreground">AI Detection Accuracy</div>
            </div>
            <div>
              <div className="text-4xl md:text-5xl font-bold text-primary mb-2">2.3s</div>
              <div className="text-muted-foreground">Average Response Time</div>
            </div>
            <div>
              <div className="text-4xl md:text-5xl font-bold text-primary mb-2">46%</div>
              <div className="text-muted-foreground">Reduction in False Positives</div>
            </div>
            <div>
              <div className="text-4xl md:text-5xl font-bold text-primary mb-2">14.5h</div>
              <div className="text-muted-foreground">SOC Hours Saved Daily</div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-primary to-primary/90 text-primary-foreground">
        <div className="container px-4 md:px-6 text-center">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">Ready to Transform Your Security Posture?</h2>
            <p className="text-primary/90 mb-8 text-lg">
              Join forward-thinking organizations leveraging AI to stay ahead of cyber threats.
            </p>
            <Button 
              size="lg" 
              className="px-8 py-6 text-base rounded-lg bg-background text-primary hover:bg-muted shadow-lg hover:shadow-xl transition-all duration-300"
              onClick={() => router.push('/login')}
            >
              Start Free Trial
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </div>
        </div>
      </section>
    </div>
  )
}