"use client"

import * as React from "react"
import { Line, LineChart, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from "recharts"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { TrendingUp, TrendingDown, Brain, Users, BarChart3 } from "lucide-react"
import { getLearningTimeline, getAnalystFeedback } from "@/lib/mock-data"
import { cn } from "@/lib/utils"

interface AdaptiveLearningLoopProps {
  className?: string
}

export function AdaptiveLearningLoop({ className }: AdaptiveLearningLoopProps) {
  const learningTimeline = getLearningTimeline()
  const feedbackData = getAnalystFeedback()
  const [activeTab, setActiveTab] = React.useState<"timeline" | "feedback" | "accuracy">("timeline")

  // Prepare chart data
  const chartData = learningTimeline.map(event => ({
    date: event.date,
    accuracy: event.accuracyAfter,
    feedback: event.feedbackCount
  }))

  // Calculate metrics
  const totalFeedback = feedbackData.length
  const correctFeedback = feedbackData.filter(fb => fb.feedback === "correct").length
  const needsAdjustmentFeedback = feedbackData.filter(fb => fb.feedback === "needs-adjustment").length
  const incorrectFeedback = feedbackData.filter(fb => fb.feedback === "incorrect").length
  const improvementRate = Math.round((correctFeedback / totalFeedback) * 100) || 0

  return (
    <Card className={cn("overflow-hidden border-primary/20 bg-card/50 backdrop-blur-sm", className)}>
      <CardHeader className="border-b border-border/50 bg-muted/30">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-primary/10">
              <Brain className="w-4 h-4 text-primary" />
            </div>
            <CardTitle className="text-lg">Adaptive Learning Loop</CardTitle>
          </div>
          <Badge variant="outline" className="bg-primary/10 text-primary border-primary/20">
            AI Model Evolution
          </Badge>
        </div>
        <CardDescription>Model learning timeline and analyst feedback impact</CardDescription>
      </CardHeader>
      <CardContent className="pt-6 space-y-6">
        {/* Tabs */}
        <div className="flex border-b border-border">
          <button
            className={cn(
              "px-4 py-2 text-sm font-medium border-b-2 transition-colors",
              activeTab === "timeline"
                ? "border-primary text-primary"
                : "border-transparent text-muted-foreground hover:text-foreground"
            )}
            onClick={() => setActiveTab("timeline")}
          >
            Learning Timeline
          </button>
          <button
            className={cn(
              "px-4 py-2 text-sm font-medium border-b-2 transition-colors",
              activeTab === "feedback"
                ? "border-primary text-primary"
                : "border-transparent text-muted-foreground hover:text-foreground"
            )}
            onClick={() => setActiveTab("feedback")}
          >
            Analyst Feedback
          </button>
          <button
            className={cn(
              "px-4 py-2 text-sm font-medium border-b-2 transition-colors",
              activeTab === "accuracy"
                ? "border-primary text-primary"
                : "border-transparent text-muted-foreground hover:text-foreground"
            )}
            onClick={() => setActiveTab("accuracy")}
          >
            Accuracy Evolution
          </button>
        </div>

        {/* Tab Content */}
        {activeTab === "timeline" && (
          <div className="space-y-6">
            <div className="h-[300px]">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={chartData}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="hsl(var(--border)/0.3)" />
                  <XAxis 
                    dataKey="date" 
                    axisLine={false} 
                    tickLine={false} 
                    tick={{ fontSize: 12 }}
                  />
                  <YAxis 
                    axisLine={false} 
                    tickLine={false} 
                    domain={[70, 100]}
                    tick={{ fontSize: 12 }}
                  />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "hsl(var(--card))",
                      border: "1px solid hsl(var(--border))",
                      borderRadius: "8px",
                    }}
                    formatter={(value, name) => [
                      name === "accuracy" ? `${value}%` : value,
                      name === "accuracy" ? "Accuracy" : "Feedback Count"
                    ]}
                  />
                  <Legend />
                  <Line
                    type="monotone"
                    dataKey="accuracy"
                    stroke="hsl(var(--primary))"
                    strokeWidth={3}
                    dot={{ r: 4 }}
                    activeDot={{ r: 6 }}
                    name="Accuracy"
                  />
                  <Line
                    type="monotone"
                    dataKey="feedback"
                    stroke="hsl(var(--muted-foreground))"
                    strokeWidth={2}
                    strokeDasharray="3 3"
                    dot={{ r: 4 }}
                    name="Feedback Count"
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="p-4 rounded-lg bg-primary/5 border border-primary/20">
                <div className="flex items-center gap-2 mb-2">
                  <TrendingUp className="h-4 w-4 text-primary" />
                  <span className="font-medium">Initial Accuracy</span>
                </div>
                <p className="text-2xl font-bold">{learningTimeline[0]?.accuracyBefore}%</p>
                <p className="text-xs text-muted-foreground">Model baseline</p>
              </div>
              <div className="p-4 rounded-lg bg-success/5 border border-success/20">
                <div className="flex items-center gap-2 mb-2">
                  <TrendingUp className="h-4 w-4 text-success" />
                  <span className="font-medium">Current Accuracy</span>
                </div>
                <p className="text-2xl font-bold">{learningTimeline[learningTimeline.length - 1]?.accuracyAfter}%</p>
                <p className="text-xs text-muted-foreground">After learning</p>
              </div>
              <div className="p-4 rounded-lg bg-warning/5 border border-warning/20">
                <div className="flex items-center gap-2 mb-2">
                  <BarChart3 className="h-4 w-4 text-warning" />
                  <span className="font-medium">Improvement</span>
                </div>
                <p className="text-2xl font-bold">+{learningTimeline[learningTimeline.length - 1]?.accuracyAfter - learningTimeline[0]?.accuracyBefore}%</p>
                <p className="text-xs text-muted-foreground">Net gain</p>
              </div>
            </div>
          </div>
        )}

        {activeTab === "feedback" && (
          <div className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div className="p-4 rounded-lg bg-success/5 border border-success/20">
                <div className="flex items-center gap-2 mb-1">
                  <div className="w-3 h-3 rounded-full bg-success" />
                  <span className="text-sm font-medium">Correct</span>
                </div>
                <p className="text-xl font-bold">{correctFeedback}</p>
                <p className="text-xs text-muted-foreground">Validations</p>
              </div>
              <div className="p-4 rounded-lg bg-warning/5 border border-warning/20">
                <div className="flex items-center gap-2 mb-1">
                  <div className="w-3 h-3 rounded-full bg-warning" />
                  <span className="text-sm font-medium">Adjustment</span>
                </div>
                <p className="text-xl font-bold">{needsAdjustmentFeedback}</p>
                <p className="text-xs text-muted-foreground">Refinements</p>
              </div>
              <div className="p-4 rounded-lg bg-destructive/5 border border-destructive/20">
                <div className="flex items-center gap-2 mb-1">
                  <div className="w-3 h-3 rounded-full bg-destructive" />
                  <span className="text-sm font-medium">Incorrect</span>
                </div>
                <p className="text-xl font-bold">{incorrectFeedback}</p>
                <p className="text-xs text-muted-foreground">Errors</p>
              </div>
              <div className="p-4 rounded-lg bg-primary/5 border border-primary/20">
                <div className="flex items-center gap-2 mb-1">
                  <Users className="h-3 w-3 text-primary" />
                  <span className="text-sm font-medium">Total</span>
                </div>
                <p className="text-xl font-bold">{totalFeedback}</p>
                <p className="text-xs text-muted-foreground">Feedback items</p>
              </div>
            </div>

            <div className="space-y-3">
              <h4 className="font-semibold text-sm">Recent Feedback</h4>
              <div className="space-y-2 max-h-60 overflow-y-auto">
                {feedbackData.slice(0, 5).map((feedback, index) => (
                  <div 
                    key={feedback.id} 
                    className="p-3 rounded-lg border border-border/50 hover:bg-accent/30 transition-colors"
                  >
                    <div className="flex items-start justify-between">
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-1">
                          <Badge variant="outline" className={cn(
                            "text-xs capitalize",
                            feedback.feedback === "correct" && "text-success border-success/30",
                            feedback.feedback === "needs-adjustment" && "text-warning border-warning/30",
                            feedback.feedback === "incorrect" && "text-destructive border-destructive/30"
                          )}>
                            {feedback.feedback}
                          </Badge>
                          <span className="text-xs text-muted-foreground">{feedback.timestamp.split('T')[0]}</span>
                        </div>
                        <p className="text-sm font-medium truncate">{feedback.analyst}</p>
                        <p className="text-xs text-muted-foreground truncate">{feedback.comment}</p>
                      </div>
                      <div className="flex flex-wrap gap-1 ml-2">
                        {feedback.impactedModels.slice(0, 2).map((model, idx) => (
                          <Badge key={idx} variant="secondary" className="text-xs">
                            {model}
                          </Badge>
                        ))}
                        {feedback.impactedModels.length > 2 && (
                          <Badge variant="secondary" className="text-xs">
                            +{feedback.impactedModels.length - 2}
                          </Badge>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {activeTab === "accuracy" && (
          <div className="space-y-6">
            <div className="space-y-4">
              <div>
                <div className="flex items-center justify-between mb-1">
                  <span className="text-sm font-medium">Current Model Accuracy</span>
                  <span className="text-sm font-bold text-primary">
                    {learningTimeline[learningTimeline.length - 1]?.accuracyAfter}%
                  </span>
                </div>
                <Progress 
                  value={learningTimeline[learningTimeline.length - 1]?.accuracyAfter} 
                  className="h-3" 
                />
                <p className="text-xs text-muted-foreground mt-1">
                  Confidence in autonomous decisions
                </p>
              </div>

              <div>
                <div className="flex items-center justify-between mb-1">
                  <span className="text-sm font-medium">Feedback Integration Rate</span>
                  <span className="text-sm font-bold text-success">{improvementRate}%</span>
                </div>
                <Progress 
                  value={improvementRate} 
                  className="h-3" 
                />
                <p className="text-xs text-muted-foreground mt-1">
                  Positive impact from analyst feedback
                </p>
              </div>

              <div>
                <div className="flex items-center justify-between mb-1">
                  <span className="text-sm font-medium">Model Stability</span>
                  <span className="text-sm font-bold text-warning">94%</span>
                </div>
                <Progress 
                  value={94} 
                  className="h-3" 
                />
                <p className="text-xs text-muted-foreground mt-1">
                  Consistency across different scenarios
                </p>
              </div>
            </div>

            <div className="p-4 rounded-lg bg-muted/50 border border-border">
              <h4 className="font-semibold text-sm mb-3">Model Confidence Evolution</h4>
              <div className="space-y-3">
                {learningTimeline.slice(-3).reverse().map((event, index) => (
                  <div key={event.id} className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium">{event.event}</p>
                      <p className="text-xs text-muted-foreground">{event.date}</p>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="text-right">
                        <p className="text-sm font-bold text-primary">{event.accuracyAfter}%</p>
                        <p className="text-xs text-muted-foreground">
                          {index === 0 ? "Current" : index === 1 ? "Previous" : "Baseline"}
                        </p>
                      </div>
                      <div className="w-24">
                        <Progress 
                          value={event.accuracyAfter} 
                          className="h-2" 
                        />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  )
}