"use client"

import { useState } from "react"
import { Search, Mic, Sparkles } from "lucide-react"
import { Button } from "@/components/ui/button"

export function WelcomeSection() {
  const [searchQuery, setSearchQuery] = useState("")
  const [isFocused, setIsFocused] = useState(false)

  const quickSuggestions = [
    "Headache and fatigue",
    "Schedule a checkup",
    "View test results",
    "Find a specialist",
  ]

  return (
    <section className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-primary via-primary to-[oklch(0.55_0.12_220)] p-8 text-primary-foreground md:p-12">
      {/* Background decoration */}
      <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-white/10 blur-3xl" />
      <div className="absolute -bottom-32 -left-32 h-96 w-96 rounded-full bg-[oklch(0.7_0.1_200)]/20 blur-3xl" />
      
      <div className="relative z-10">
        <div className="mb-2 flex items-center gap-2">
          <Sparkles className="h-5 w-5 text-[oklch(0.85_0.08_200)]" />
          <span className="text-sm font-medium text-primary-foreground/80">
            AI-Powered Health Assistant
          </span>
        </div>
        
        <h1 className="mb-2 text-3xl font-bold tracking-tight text-balance md:text-4xl lg:text-5xl">
          Welcome back, Nguyen An
        </h1>
        <p className="mb-8 max-w-xl text-lg text-primary-foreground/80">
          How can we help you today? Describe your symptoms or ask any health-related questions.
        </p>

        <div
          className={`relative mx-auto max-w-2xl transition-all duration-300 ${
            isFocused ? "scale-[1.02]" : ""
          }`}
        >
          <div
            className={`flex items-center gap-3 rounded-2xl bg-white/95 p-2 shadow-2xl backdrop-blur-sm transition-all duration-300 ${
              isFocused ? "ring-4 ring-white/50" : ""
            }`}
          >
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary/10">
              <Search className="h-5 w-5 text-primary" />
            </div>
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onFocus={() => setIsFocused(true)}
              onBlur={() => setIsFocused(false)}
              placeholder="Tell us how you feel today?"
              className="h-12 flex-1 bg-transparent text-foreground placeholder:text-muted-foreground focus:outline-none"
            />
            <Button
              variant="ghost"
              size="icon"
              className="shrink-0 text-muted-foreground hover:text-primary"
            >
              <Mic className="h-5 w-5" />
            </Button>
            <Button className="shrink-0 rounded-xl bg-primary px-6 text-primary-foreground hover:bg-primary/90">
              Search
            </Button>
          </div>
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-center gap-2">
          <span className="text-sm text-primary-foreground/70">Quick:</span>
          {quickSuggestions.map((suggestion) => (
            <button
              key={suggestion}
              onClick={() => setSearchQuery(suggestion)}
              className="rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-sm font-medium text-primary-foreground/90 transition-all hover:bg-white/20"
            >
              {suggestion}
            </button>
          ))}
        </div>
      </div>
    </section>
  )
}
