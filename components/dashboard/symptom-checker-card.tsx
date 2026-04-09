"use client"

import { useState } from "react"
import { Activity, ChevronRight, Stethoscope, Brain, Heart, Bone } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import Link from "next/link"

const departments = [
  { 
    name: "General Medicine", 
    icon: Stethoscope, 
    color: "bg-primary/10 text-primary",
    symptoms: ["Fever", "Fatigue", "Cold"]
  },
  { 
    name: "Cardiology", 
    icon: Heart, 
    color: "bg-red-500/10 text-red-500",
    symptoms: ["Chest pain", "Palpitations"]
  },
  { 
    name: "Neurology", 
    icon: Brain, 
    color: "bg-[oklch(0.7_0.1_200)]/10 text-[oklch(0.5_0.1_200)]",
    symptoms: ["Headache", "Dizziness"]
  },
  { 
    name: "Orthopedics", 
    icon: Bone, 
    color: "bg-amber-500/10 text-amber-600",
    symptoms: ["Joint pain", "Back pain"]
  },
]

export function SymptomCheckerCard() {
  const [selectedSymptoms, setSelectedSymptoms] = useState<string[]>([])
  const [suggestedDepartment, setSuggestedDepartment] = useState<typeof departments[0] | null>(null)

  const commonSymptoms = [
    "Headache", "Fever", "Fatigue", "Chest pain", 
    "Cough", "Joint pain", "Dizziness", "Nausea"
  ]

  const toggleSymptom = (symptom: string) => {
    setSelectedSymptoms(prev => {
      const newSymptoms = prev.includes(symptom) 
        ? prev.filter(s => s !== symptom)
        : [...prev, symptom]
      
      // Find suggested department based on symptoms
      if (newSymptoms.length > 0) {
        const dept = departments.find(d => 
          d.symptoms.some(s => newSymptoms.includes(s))
        ) || departments[0]
        setSuggestedDepartment(dept)
      } else {
        setSuggestedDepartment(null)
      }
      
      return newSymptoms
    })
  }

  return (
    <Card className="group overflow-hidden border-border/50 bg-card transition-all duration-300 hover:border-primary/30 hover:shadow-lg hover:shadow-primary/5">
      <CardHeader className="pb-4">
        <div className="flex items-start justify-between">
          <div className="flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10">
              <Activity className="h-6 w-6 text-primary" />
            </div>
            <div>
              <CardTitle className="text-lg font-semibold">Symptom Checker</CardTitle>
              <p className="text-sm text-muted-foreground">AI-powered department routing</p>
            </div>
          </div>
          <span className="rounded-full bg-[oklch(0.85_0.08_200)] px-3 py-1 text-xs font-medium text-[oklch(0.3_0.12_240)]">
            Smart AI
          </span>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        <div>
          <p className="mb-3 text-sm font-medium text-foreground">Select your symptoms:</p>
          <div className="flex flex-wrap gap-2">
            {commonSymptoms.map((symptom) => (
              <button
                key={symptom}
                onClick={() => toggleSymptom(symptom)}
                className={`rounded-full border px-3 py-1.5 text-sm font-medium transition-all ${
                  selectedSymptoms.includes(symptom)
                    ? "border-primary bg-primary text-primary-foreground"
                    : "border-border bg-secondary/50 text-muted-foreground hover:border-primary/50 hover:text-foreground"
                }`}
              >
                {symptom}
              </button>
            ))}
          </div>
        </div>

        {suggestedDepartment && (
          <div className="rounded-xl border border-primary/20 bg-primary/5 p-4">
            <p className="mb-2 text-xs font-medium uppercase tracking-wider text-muted-foreground">
              Recommended Department
            </p>
            <div className="flex items-center gap-3">
              <div className={`flex h-10 w-10 items-center justify-center rounded-lg ${suggestedDepartment.color}`}>
                <suggestedDepartment.icon className="h-5 w-5" />
              </div>
              <div className="flex-1">
                <p className="font-semibold text-foreground">{suggestedDepartment.name}</p>
                <p className="text-xs text-muted-foreground">Based on your symptoms</p>
              </div>
              <ChevronRight className="h-5 w-5 text-muted-foreground" />
            </div>
          </div>
        )}

        <Button asChild className="w-full gap-2 bg-primary text-primary-foreground hover:bg-primary/90">
          <Link href="/symptom-analyzer">
            Start Full Assessment
            <ChevronRight className="h-4 w-4" />
          </Link>
        </Button>
      </CardContent>
    </Card>
  )
}
