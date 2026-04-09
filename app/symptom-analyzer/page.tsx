"use client"

import { useState, useRef, useEffect } from "react"
import { 
  Send, 
  Bot, 
  User, 
  Sparkles, 
  ArrowLeft,
  Stethoscope,
  Activity,
  ClipboardCheck,
  CheckCircle2,
  Circle,
  Clock,
  ChevronRight,
  FileText
} from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import Link from "next/link"

interface Message {
  id: string
  role: "assistant" | "user"
  content: string
  timestamp: Date
  options?: string[]
}

interface JourneyStep {
  id: number
  title: string
  titleVi: string
  description: string
  status: "completed" | "current" | "upcoming"
  estimatedTime?: string
}

const initialMessages: Message[] = [
  {
    id: "1",
    role: "assistant",
    content: "Hello! I'm your Patient Copilot. I'm here to help understand your symptoms and guide you to the right care. What brings you in today?",
    timestamp: new Date(Date.now() - 300000),
  },
  {
    id: "2",
    role: "user",
    content: "I've been having stomach pain for the past few days",
    timestamp: new Date(Date.now() - 240000),
  },
  {
    id: "3",
    role: "assistant",
    content: "I noticed you mentioned stomach pain. Does it feel sharp or dull?",
    timestamp: new Date(Date.now() - 180000),
    options: ["Sharp, stabbing pain", "Dull, aching pain", "Cramping sensation", "Burning feeling"],
  },
]

const journeySteps: JourneyStep[] = [
  {
    id: 1,
    title: "Initial Consultation",
    titleVi: "Khám ban đầu",
    description: "Meet with a gastroenterologist to discuss your symptoms",
    status: "upcoming",
    estimatedTime: "15-20 min",
  },
  {
    id: 2,
    title: "Ultrasound",
    titleVi: "Siêu âm",
    description: "Abdominal ultrasound to examine internal organs",
    status: "upcoming",
    estimatedTime: "20-30 min",
  },
  {
    id: 3,
    title: "Results Review",
    titleVi: "Xem kết quả",
    description: "Review findings and discuss treatment options",
    status: "upcoming",
    estimatedTime: "10-15 min",
  },
]

export default function SymptomAnalyzerPage() {
  const [messages, setMessages] = useState<Message[]>(initialMessages)
  const [inputValue, setInputValue] = useState("")
  const [isTyping, setIsTyping] = useState(false)
  const [confidence, setConfidence] = useState(85)
  const [steps, setSteps] = useState<JourneyStep[]>(journeySteps)
  const messagesEndRef = useRef<HTMLDivElement>(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  const handleSendMessage = (content: string) => {
    if (!content.trim()) return

    const userMessage: Message = {
      id: Date.now().toString(),
      role: "user",
      content: content.trim(),
      timestamp: new Date(),
    }

    setMessages(prev => [...prev, userMessage])
    setInputValue("")
    setIsTyping(true)

    // Simulate AI response
    setTimeout(() => {
      const responses = [
        {
          content: "Thank you for that detail. How long have you been experiencing this pain? And does it get worse after eating?",
          options: ["Less than a week", "1-2 weeks", "More than 2 weeks"],
        },
        {
          content: "I understand. Based on what you've shared, I'm becoming more confident about the recommended pathway. Have you noticed any other symptoms like nausea, bloating, or changes in appetite?",
          options: ["Yes, I feel nauseous", "I've had bloating", "Loss of appetite", "No other symptoms"],
        },
        {
          content: "This information is very helpful. I'm now updating your predicted care journey. Is there anything else you'd like to add before we finalize the recommendation?",
        },
      ]

      const randomResponse = responses[Math.floor(Math.random() * responses.length)]

      const aiMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: "assistant",
        content: randomResponse.content,
        timestamp: new Date(),
        options: randomResponse.options,
      }

      setMessages(prev => [...prev, aiMessage])
      setIsTyping(false)

      // Update confidence and journey
      setConfidence(prev => Math.min(95, prev + Math.floor(Math.random() * 5)))
      
      // Randomly update a step to current
      if (Math.random() > 0.5) {
        setSteps(prev => prev.map((step, index) => ({
          ...step,
          status: index === 0 ? "current" : step.status
        })))
      }
    }, 1500)
  }

  const handleOptionClick = (option: string) => {
    handleSendMessage(option)
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    handleSendMessage(inputValue)
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-50 border-b border-border/50 bg-card/80 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-4">
            <Link href="/">
              <Button variant="ghost" size="icon" className="text-muted-foreground hover:text-foreground">
                <ArrowLeft className="h-5 w-5" />
              </Button>
            </Link>
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary">
                <Sparkles className="h-5 w-5 text-primary-foreground" />
              </div>
              <div>
                <h1 className="text-lg font-semibold text-foreground">Symptom Analyzer</h1>
                <p className="text-xs text-muted-foreground">Powered by Patient Copilot AI</p>
              </div>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <span className="flex items-center gap-1.5 rounded-full bg-emerald-500/10 px-3 py-1.5 text-xs font-medium text-emerald-600">
              <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-500" />
              AI Active
            </span>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
        <div className="grid gap-6 lg:grid-cols-5">
          {/* Chat Interface - Left Side */}
          <div className="lg:col-span-3">
            <Card className="flex h-[calc(100vh-180px)] flex-col overflow-hidden border-border/50">
              {/* Chat Header */}
              <CardHeader className="flex-shrink-0 border-b border-border/50 bg-secondary/30 py-4">
                <div className="flex items-center gap-3">
                  <div className="relative">
                    <Avatar className="h-12 w-12 border-2 border-primary/20">
                      <AvatarFallback className="bg-primary/10 text-primary">
                        <Bot className="h-6 w-6" />
                      </AvatarFallback>
                    </Avatar>
                    <span className="absolute bottom-0 right-0 h-3 w-3 rounded-full border-2 border-card bg-emerald-500" />
                  </div>
                  <div>
                    <CardTitle className="text-base font-semibold">Patient Copilot</CardTitle>
                    <p className="text-sm text-muted-foreground">Your AI Health Assistant</p>
                  </div>
                </div>
              </CardHeader>

              {/* Messages Container */}
              <CardContent className="flex-1 overflow-y-auto p-4">
                <div className="space-y-4">
                  {messages.map((message) => (
                    <div
                      key={message.id}
                      className={`flex gap-3 ${message.role === "user" ? "flex-row-reverse" : ""}`}
                    >
                      <Avatar className={`h-8 w-8 flex-shrink-0 ${message.role === "user" ? "bg-primary" : "bg-[oklch(0.85_0.08_200)]"}`}>
                        <AvatarFallback className={message.role === "user" ? "bg-primary text-primary-foreground" : "bg-[oklch(0.85_0.08_200)] text-[oklch(0.3_0.12_240)]"}>
                          {message.role === "user" ? <User className="h-4 w-4" /> : <Bot className="h-4 w-4" />}
                        </AvatarFallback>
                      </Avatar>
                      <div className={`max-w-[80%] space-y-2 ${message.role === "user" ? "items-end" : ""}`}>
                        <div
                          className={`rounded-2xl px-4 py-3 ${
                            message.role === "user"
                              ? "bg-primary text-primary-foreground"
                              : "bg-secondary/50 text-foreground"
                          }`}
                        >
                          <p className="text-sm leading-relaxed">{message.content}</p>
                        </div>
                        {message.options && (
                          <div className="flex flex-wrap gap-2 pt-1">
                            {message.options.map((option) => (
                              <button
                                key={option}
                                onClick={() => handleOptionClick(option)}
                                className="rounded-full border border-primary/30 bg-card px-3 py-1.5 text-xs font-medium text-primary transition-all hover:border-primary hover:bg-primary/10"
                              >
                                {option}
                              </button>
                            ))}
                          </div>
                        )}
                        <p className="text-xs text-muted-foreground">
                          {message.timestamp.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
                        </p>
                      </div>
                    </div>
                  ))}

                  {/* Typing Indicator */}
                  {isTyping && (
                    <div className="flex gap-3">
                      <Avatar className="h-8 w-8 bg-[oklch(0.85_0.08_200)]">
                        <AvatarFallback className="bg-[oklch(0.85_0.08_200)] text-[oklch(0.3_0.12_240)]">
                          <Bot className="h-4 w-4" />
                        </AvatarFallback>
                      </Avatar>
                      <div className="rounded-2xl bg-secondary/50 px-4 py-3">
                        <div className="flex gap-1">
                          <span className="h-2 w-2 animate-bounce rounded-full bg-muted-foreground/50 [animation-delay:-0.3s]" />
                          <span className="h-2 w-2 animate-bounce rounded-full bg-muted-foreground/50 [animation-delay:-0.15s]" />
                          <span className="h-2 w-2 animate-bounce rounded-full bg-muted-foreground/50" />
                        </div>
                      </div>
                    </div>
                  )}
                  <div ref={messagesEndRef} />
                </div>
              </CardContent>

              {/* Input Area */}
              <div className="flex-shrink-0 border-t border-border/50 bg-card p-4">
                <form onSubmit={handleSubmit} className="flex gap-3">
                  <Input
                    value={inputValue}
                    onChange={(e) => setInputValue(e.target.value)}
                    placeholder="Describe your symptoms..."
                    className="flex-1 border-border/50 bg-secondary/30 focus-visible:ring-primary"
                  />
                  <Button 
                    type="submit" 
                    size="icon" 
                    className="h-10 w-10 shrink-0 bg-primary text-primary-foreground hover:bg-primary/90"
                    disabled={!inputValue.trim() || isTyping}
                  >
                    <Send className="h-4 w-4" />
                  </Button>
                </form>
                <p className="mt-2 text-center text-xs text-muted-foreground">
                  Your conversation is confidential and protected by HIPAA guidelines
                </p>
              </div>
            </Card>
          </div>

          {/* Predicted Journey - Right Side */}
          <div className="lg:col-span-2">
            <div className="sticky top-24 space-y-4">
              {/* Department Recommendation */}
              <Card className="overflow-hidden border-border/50">
                <CardHeader className="border-b border-border/50 bg-primary/5 pb-4">
                  <div className="flex items-center justify-between">
                    <CardTitle className="flex items-center gap-2 text-base">
                      <Activity className="h-5 w-5 text-primary" />
                      Predicted Journey
                    </CardTitle>
                    <span className="rounded-full bg-[oklch(0.85_0.08_200)] px-2 py-0.5 text-xs font-medium text-[oklch(0.3_0.12_240)]">
                      Live
                    </span>
                  </div>
                </CardHeader>
                <CardContent className="p-4">
                  {/* Recommended Department */}
                  <div className="mb-6 rounded-xl border border-primary/20 bg-primary/5 p-4">
                    <div className="mb-3 flex items-center justify-between">
                      <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                        Recommended Department
                      </p>
                      <span className="flex items-center gap-1 rounded-full bg-emerald-500/10 px-2 py-0.5 text-xs font-semibold text-emerald-600">
                        {confidence}% confidence
                      </span>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10">
                        <Stethoscope className="h-6 w-6 text-primary" />
                      </div>
                      <div>
                        <p className="text-lg font-semibold text-foreground">Gastroenterology</p>
                        <p className="text-sm text-muted-foreground">Tiêu hóa</p>
                      </div>
                    </div>
                    <div className="mt-3 h-2 overflow-hidden rounded-full bg-secondary">
                      <div 
                        className="h-full rounded-full bg-primary transition-all duration-500"
                        style={{ width: `${confidence}%` }}
                      />
                    </div>
                  </div>

                  {/* Journey Steps */}
                  <div className="space-y-1">
                    <p className="mb-3 text-sm font-medium text-foreground">Care Pathway</p>
                    {steps.map((step, index) => (
                      <div key={step.id} className="relative">
                        {/* Connector Line */}
                        {index < steps.length - 1 && (
                          <div className="absolute left-[15px] top-[38px] h-[calc(100%-10px)] w-0.5 bg-border" />
                        )}
                        
                        <div className={`flex gap-3 rounded-xl p-3 transition-all ${
                          step.status === "current" 
                            ? "bg-primary/5 border border-primary/20" 
                            : step.status === "completed"
                            ? "bg-emerald-500/5"
                            : "hover:bg-secondary/50"
                        }`}>
                          {/* Status Icon */}
                          <div className="relative z-10 flex h-8 w-8 shrink-0 items-center justify-center">
                            {step.status === "completed" ? (
                              <CheckCircle2 className="h-6 w-6 text-emerald-500" />
                            ) : step.status === "current" ? (
                              <div className="flex h-6 w-6 items-center justify-center rounded-full border-2 border-primary bg-primary/10">
                                <Circle className="h-3 w-3 fill-primary text-primary" />
                              </div>
                            ) : (
                              <Circle className="h-6 w-6 text-muted-foreground/40" />
                            )}
                          </div>
                          
                          {/* Step Content */}
                          <div className="flex-1 min-w-0">
                            <div className="flex items-start justify-between gap-2">
                              <div>
                                <p className={`font-medium ${
                                  step.status === "current" 
                                    ? "text-primary" 
                                    : step.status === "completed"
                                    ? "text-emerald-600"
                                    : "text-foreground"
                                }`}>
                                  {step.title}
                                </p>
                                <p className="text-xs text-muted-foreground">{step.titleVi}</p>
                              </div>
                              {step.estimatedTime && (
                                <span className="flex shrink-0 items-center gap-1 text-xs text-muted-foreground">
                                  <Clock className="h-3 w-3" />
                                  {step.estimatedTime}
                                </span>
                              )}
                            </div>
                            <p className="mt-1 text-xs text-muted-foreground">{step.description}</p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Action Button */}
              <Button className="w-full gap-2 bg-primary text-primary-foreground hover:bg-primary/90">
                <FileText className="h-4 w-4" />
                Book This Journey
                <ChevronRight className="h-4 w-4" />
              </Button>

              {/* Info Card */}
              <Card className="border-border/50 bg-[oklch(0.85_0.08_200)]/20">
                <CardContent className="p-4">
                  <div className="flex gap-3">
                    <ClipboardCheck className="h-5 w-5 shrink-0 text-[oklch(0.3_0.12_240)]" />
                    <div>
                      <p className="text-sm font-medium text-foreground">AI-Assisted Routing</p>
                      <p className="mt-1 text-xs text-muted-foreground">
                        Our AI analyzes your symptoms in real-time to recommend the most appropriate care pathway. 
                        Final diagnosis will be made by qualified physicians.
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
