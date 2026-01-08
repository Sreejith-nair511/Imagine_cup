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
              onClick={() => router.push('/dashboard')} // Changed from '/login' to '/dashboard' since we removed login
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
          
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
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

      {/* Microsoft Azure Integration Section */}
      <section className="py-20 bg-card">
        <div className="container px-4 md:px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Powered by Microsoft Azure</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Built on Microsoft's enterprise-grade cloud platform for maximum security and scalability
            </p>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
            <div className="text-center p-6 rounded-lg border bg-background/50">
              <div className="w-12 h-12 rounded-lg bg-blue-500/10 flex items-center justify-center mx-auto mb-4">
                <Shield className="h-6 w-6 text-blue-500" />
              </div>
              <h3 className="font-semibold mb-2">Azure Security Center</h3>
              <p className="text-sm text-muted-foreground">Advanced threat protection and security management</p>
            </div>
            
            <div className="text-center p-6 rounded-lg border bg-background/50">
              <div className="w-12 h-12 rounded-lg bg-blue-500/10 flex items-center justify-center mx-auto mb-4">
                <Target className="h-6 w-6 text-blue-500" />
              </div>
              <h3 className="font-semibold mb-2">Azure Cognitive Services</h3>
              <p className="text-sm text-muted-foreground">AI-powered threat detection and analysis</p>
            </div>
            
            <div className="text-center p-6 rounded-lg border bg-background/50">
              <div className="w-12 h-12 rounded-lg bg-blue-500/10 flex items-center justify-center mx-auto mb-4">
                <TrendingUp className="h-6 w-6 text-blue-500" />
              </div>
              <h3 className="font-semibold mb-2">Azure Machine Learning</h3>
              <p className="text-sm text-muted-foreground">Predictive analytics for threat forecasting</p>
            </div>
            
            <div className="text-center p-6 rounded-lg border bg-background/50">
              <div className="w-12 h-12 rounded-lg bg-blue-500/10 flex items-center justify-center mx-auto mb-4">
                <Users className="h-6 w-6 text-blue-500" />
              </div>
              <h3 className="font-semibold mb-2">Azure Active Directory</h3>
              <p className="text-sm text-muted-foreground">Secure identity and access management</p>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20">
        <div className="container px-4 md:px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Proven Results</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Organizations worldwide are experiencing transformative security improvements
            </p>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8 text-center">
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

      {/* Case Studies Section */}
      <section className="py-20 bg-muted">
        <div className="container px-4 md:px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Case Studies</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Real-world examples of organizations transforming their security posture
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Retail Case Study */}
            <Card className="border-0 shadow-lg hover:shadow-xl transition-all duration-300">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Shield className="h-5 w-5 text-primary" />
                  Retail Corporation
                </CardTitle>
                <CardDescription>Mid-sized retail company with 500+ employees</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Incidents Reduced</span>
                    <span className="font-semibold">81%</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Response Time</span>
                    <span className="font-semibold">87.5% faster</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Cost Savings</span>
                    <span className="font-semibold">$450K/year</span>
                  </div>
                </div>
              </CardContent>
            </Card>
            
            {/* Healthcare Case Study */}
            <Card className="border-0 shadow-lg hover:shadow-xl transition-all duration-300">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Shield className="h-5 w-5 text-primary" />
                  Healthcare Network
                </CardTitle>
                <CardDescription>Regional healthcare with 8 hospitals</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Incidents Reduced</span>
                    <span className="font-semibold">85.7%</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Response Time</span>
                    <span className="font-semibold">93.3% faster</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Cost Savings</span>
                    <span className="font-semibold">$800K/year</span>
                  </div>
                </div>
              </CardContent>
            </Card>
            
            {/* Bangalore Case Study */}
            <Card className="border-0 shadow-lg hover:shadow-xl transition-all duration-300">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Shield className="h-5 w-5 text-primary" />
                  Bangalore Tech Hub
                </CardTitle>
                <CardDescription>IT services company in Bangalore, India</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Incidents Reduced</span>
                    <span className="font-semibold">87.5%</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Response Time</span>
                    <span className="font-semibold">95.8% faster</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Cost Savings</span>
                    <span className="font-semibold">$1.2M/year</span>
                  </div>
                </div>
              </CardContent>
            </Card>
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
              onClick={() => router.push('/dashboard')} // Changed from '/login' to '/dashboard' since we removed login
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