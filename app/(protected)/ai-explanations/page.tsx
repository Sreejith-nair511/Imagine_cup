"use client"

import * as React from "react"
import { Bot, User, Send, Sparkles } from "lucide-react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { ScrollArea } from "@/components/ui/scroll-area"
import { AdaptiveLearningLoop } from "@/components/adaptive-learning-loop"

interface Message {
  id: string
  role: "user" | "assistant"
  content: string
  timestamp: Date
  relatedIncident?: string
}

const SAMPLE_CONVERSATIONS = [
  {
    question: "Why was Sarah Chen's data exfiltration marked as critical?",
    answer:
      "Sarah Chen's activity was flagged as critical based on multiple behavioral anomalies detected by our AI system:\n\n1. **Volume Anomaly**: She downloaded 15GB of customer data, which is 450% above her 30-day baseline of 3.2GB.\n\n2. **Destination Risk**: The files were transferred to a personal Dropbox account, not an approved corporate cloud service.\n\n3. **Time Pattern**: The download occurred at 2:34 AM, outside her typical work hours (9 AM - 6 PM).\n\n4. **Access Pattern**: She accessed multiple departments' data, including HR records she doesn't normally interact with.\n\nOur confidence score of 95% reflects the convergence of these high-risk signals. I recommend immediate investigation and temporary access suspension.",
    relatedIncident: "INC-2024-001",
  },
  {
    question: "What patterns indicate the finance phishing campaign?",
    answer:
      'The AI detected a coordinated social engineering attack targeting your finance team based on:\n\n1. **Email Analysis**: 12 emails sent within a 15-minute window, all with similar subject lines impersonating your CEO.\n\n2. **Behavioral Triggers**: The emails used urgency tactics ("urgent wire transfer needed") and authority impersonation.\n\n3. **Technical Indicators**: Sender domain was similar but not identical to your corporate domain (company.co vs company.com).\n\n4. **Historical Context**: This attack pattern matches known BEC (Business Email Compromise) campaigns we\'ve seen across the industry.\n\nThe 88% confidence reflects strong pattern matching with some uncertainty around intent. No employees clicked the malicious links yet, suggesting our awareness training is effective.',
    relatedIncident: "INC-2024-002",
  },
]

export default function AIExplanationsPage() {
  const [messages, setMessages] = React.useState<Message[]>([])
  const [input, setInput] = React.useState("")
  const [isLoading, setIsLoading] = React.useState(false)
  const scrollRef = React.useRef<HTMLDivElement>(null)

  React.useEffect(() => {
    // Auto-scroll to bottom when new messages arrive
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight
    }
  }, [messages])

  function loadSampleConversation(index: number) {
    const sample = SAMPLE_CONVERSATIONS[index]
    const userMessage: Message = {
      id: Date.now().toString(),
      role: "user",
      content: sample.question,
      timestamp: new Date(),
    }
    const aiMessage: Message = {
      id: (Date.now() + 1).toString(),
      role: "assistant",
      content: sample.answer,
      timestamp: new Date(),
      relatedIncident: sample.relatedIncident,
    }
    setMessages([userMessage, aiMessage])
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!input.trim() || isLoading) return

    const userMessage: Message = {
      id: Date.now().toString(),
      role: "user",
      content: input,
      timestamp: new Date(),
    }

    setMessages((prev) => [...prev, userMessage])
    setInput("")
    setIsLoading(true)

    // Simulate AI response
    setTimeout(() => {
      const aiMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: "assistant",
        content:
          "I'm analyzing your security question. In a production environment, I would provide detailed explanations based on:\n\n1. **Behavioral Analysis**: User activity patterns, historical baselines, and anomaly detection\n\n2. **Context Correlation**: Related incidents, threat intelligence, and organizational policies\n\n3. **Risk Scoring**: Multi-factor risk assessment with confidence intervals\n\n4. **Recommendations**: Actionable next steps based on severity and context\n\nFor this demo, please use the sample questions above to see detailed AI explanations.",
        timestamp: new Date(),
      }
      setMessages((prev) => [...prev, aiMessage])
      setIsLoading(false)
    }, 1500)
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="space-y-2">
        <h1 className="text-3xl font-bold tracking-tight">AI Explanations</h1>
        <p className="text-muted-foreground">Ask SentinelAI to explain security decisions and threat analysis</p>
      </div>

      {/* Sample Questions */}
      {messages.length === 0 && (
        <div className="grid gap-4 md:grid-cols-2">
          {SAMPLE_CONVERSATIONS.map((sample, index) => (
            <Card
              key={index}
              className="cursor-pointer transition-all hover:shadow-lg hover:border-primary/50"
              onClick={() => loadSampleConversation(index)}
            >
              <CardHeader>
                <CardTitle className="text-sm flex items-start gap-2">
                  <Sparkles className="h-4 w-4 text-primary shrink-0 mt-0.5" />
                  <span className="text-balance">{sample.question}</span>
                </CardTitle>
                {sample.relatedIncident && (
                  <CardDescription>
                    <Badge variant="outline" className="font-mono text-xs mt-2">
                      {sample.relatedIncident}
                    </Badge>
                  </CardDescription>
                )}
              </CardHeader>
            </Card>
          ))}
        </div>
      )}

      {/* Adaptive Learning Loop */}
      <AdaptiveLearningLoop />

      {/* Chat Interface */}
      <Card className="flex flex-col h-[600px]">
        <CardHeader className="border-b">
          <div className="flex items-center gap-3">
            <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-primary/10">
              <Bot className="w-5 h-5 text-primary" />
            </div>
            <div>
              <CardTitle>SentinelAI Assistant</CardTitle>
              <CardDescription>Explainable AI for security operations</CardDescription>
            </div>
          </div>
        </CardHeader>

        {/* Messages */}
        <ScrollArea className="flex-1 p-6" ref={scrollRef}>
          {messages.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-center space-y-4">
              <div className="flex items-center justify-center w-16 h-16 rounded-full bg-muted">
                <Bot className="w-8 h-8 text-muted-foreground" />
              </div>
              <div className="space-y-2">
                <p className="text-lg font-medium">Ask me anything about security incidents</p>
                <p className="text-sm text-muted-foreground">Try the sample questions above or ask your own</p>
              </div>
            </div>
          ) : (
            <div className="space-y-4">
              {messages.map((message) => (
                <div key={message.id} className={`flex gap-3 ${message.role === "user" ? "justify-end" : ""}`}>
                  {message.role === "assistant" && (
                    <Avatar className="w-8 h-8 shrink-0">
                      <AvatarFallback className="bg-primary/10 text-primary">
                        <Bot className="w-4 h-4" />
                      </AvatarFallback>
                    </Avatar>
                  )}
                  <div
                    className={`max-w-[80%] rounded-lg p-4 ${
                      message.role === "user" ? "bg-primary text-primary-foreground" : "bg-muted border border-border"
                    }`}
                  >
                    <p className="text-sm whitespace-pre-line leading-relaxed">{message.content}</p>
                    {message.relatedIncident && (
                      <Badge variant="outline" className="mt-3 font-mono text-xs">
                        {message.relatedIncident}
                      </Badge>
                    )}
                    <p className="text-xs opacity-70 mt-2">
                      {message.timestamp.toLocaleTimeString("en-US", {
                        hour: "2-digit",
                        minute: "2-digit",
                      })}
                    </p>
                  </div>
                  {message.role === "user" && (
                    <Avatar className="w-8 h-8 shrink-0">
                      <AvatarFallback className="bg-secondary text-secondary-foreground">
                        <User className="w-4 h-4" />
                      </AvatarFallback>
                    </Avatar>
                  )}
                </div>
              ))}
              {isLoading && (
                <div className="flex gap-3">
                  <Avatar className="w-8 h-8 shrink-0">
                    <AvatarFallback className="bg-primary/10 text-primary">
                      <Bot className="w-4 h-4" />
                    </AvatarFallback>
                  </Avatar>
                  <div className="max-w-[80%] rounded-lg p-4 bg-muted border border-border">
                    <div className="flex gap-1">
                      <div className="w-2 h-2 rounded-full bg-primary/60 animate-bounce" />
                      <div className="w-2 h-2 rounded-full bg-primary/60 animate-bounce delay-100" />
                      <div className="w-2 h-2 rounded-full bg-primary/60 animate-bounce delay-200" />
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}
        </ScrollArea>

        {/* Input */}
        <CardContent className="border-t p-4">
          <form onSubmit={handleSubmit} className="flex gap-2">
            <Input
              placeholder="Ask about any security incident or threat..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
              disabled={isLoading}
            />
            <Button type="submit" disabled={!input.trim() || isLoading}>
              <Send className="h-4 w-4" />
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  )
}