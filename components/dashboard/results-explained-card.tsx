"use client"

import { FileText, ChevronRight, TrendingUp, TrendingDown, Minus, Sparkles } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import Link from "next/link"

const recentResults = [
  {
    name: "Blood Glucose",
    value: "95 mg/dL",
    status: "normal",
    trend: "stable",
    date: "Apr 2, 2026",
  },
  {
    name: "Cholesterol (LDL)",
    value: "118 mg/dL",
    status: "normal",
    trend: "down",
    date: "Apr 2, 2026",
  },
  {
    name: "Blood Pressure",
    value: "128/82 mmHg",
    status: "attention",
    trend: "up",
    date: "Apr 2, 2026",
  },
]

const statusStyles = {
  normal: "bg-green-500/10 text-green-600",
  attention: "bg-amber-500/10 text-amber-600",
  critical: "bg-red-500/10 text-red-600",
}

const TrendIcon = ({ trend }: { trend: string }) => {
  switch (trend) {
    case "up":
      return <TrendingUp className="h-3.5 w-3.5 text-amber-500" />
    case "down":
      return <TrendingDown className="h-3.5 w-3.5 text-green-500" />
    default:
      return <Minus className="h-3.5 w-3.5 text-muted-foreground" />
  }
}

export function ResultsExplainedCard() {
  return (
    <Card className="group overflow-hidden border-border/50 bg-card transition-all duration-300 hover:border-primary/30 hover:shadow-lg hover:shadow-primary/5">
      <CardHeader className="pb-4">
        <div className="flex items-start justify-between">
          <div className="flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-green-500/10">
              <FileText className="h-6 w-6 text-green-600" />
            </div>
            <div>
              <CardTitle className="text-lg font-semibold">Results Explained</CardTitle>
              <p className="text-sm text-muted-foreground">AI-powered insights</p>
            </div>
          </div>
          <span className="rounded-full bg-primary/10 px-3 py-1 text-xs font-medium text-primary">
            3 New
          </span>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="space-y-3">
          {recentResults.map((result) => (
            <div
              key={result.name}
              className="flex items-center justify-between rounded-lg border border-border/50 bg-secondary/30 p-3 transition-all hover:border-primary/30 hover:bg-secondary/50"
            >
              <div className="flex items-center gap-3">
                <div className="flex items-center gap-1.5">
                  <TrendIcon trend={result.trend} />
                </div>
                <div>
                  <p className="font-medium text-foreground">{result.name}</p>
                  <p className="text-xs text-muted-foreground">{result.date}</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <span className="font-semibold text-foreground">{result.value}</span>
                <span className={`rounded-full px-2 py-0.5 text-xs font-medium ${statusStyles[result.status as keyof typeof statusStyles]}`}>
                  {result.status === "normal" ? "Normal" : "Attention"}
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* AI Insight */}
        <div className="rounded-xl border border-[oklch(0.85_0.08_200)] bg-gradient-to-br from-[oklch(0.95_0.02_200)] to-[oklch(0.98_0.01_200)] p-4">
          <div className="mb-2 flex items-center gap-2">
            <Sparkles className="h-4 w-4 text-primary" />
            <span className="text-xs font-semibold uppercase tracking-wider text-primary">
              AI Insight
            </span>
          </div>
          <p className="text-sm text-muted-foreground">
            Your blood pressure shows a slight increase. Consider reducing sodium intake and 
            monitoring daily. Your other metrics look great!
          </p>
        </div>

        <Button asChild className="w-full gap-2 bg-primary text-primary-foreground hover:bg-primary/90">
          <Link href="/post-consultation">
            View All Results
            <ChevronRight className="h-4 w-4" />
          </Link>
        </Button>
      </CardContent>
    </Card>
  )
}
