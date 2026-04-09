"use client"

import { useState } from "react"
import { 
  ArrowLeft,
  Sparkles,
  FileText,
  Pill,
  Calendar,
  AlertTriangle,
  ChevronRight,
  ChevronLeft,
  Clock,
  CheckCircle2,
  TrendingUp,
  TrendingDown,
  Minus,
  Info,
  Download,
  Share2
} from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import Link from "next/link"

interface LabResult {
  id: string
  name: string
  nameVi: string
  value: string
  unit: string
  referenceRange: string
  status: "normal" | "high" | "low" | "critical"
  trend: "up" | "down" | "stable"
  aiExplanation: string
}

interface Medication {
  id: string
  name: string
  dosage: string
  frequency: string
  time: string
  taken: boolean
}

interface CalendarDay {
  date: number
  day: string
  isToday: boolean
  hasFollowUp: boolean
  hasMedication: boolean
}

const labResults: LabResult[] = [
  {
    id: "1",
    name: "HbA1c",
    nameVi: "Đường huyết tích lũy",
    value: "6.8",
    unit: "%",
    referenceRange: "4.0 - 5.6%",
    status: "high",
    trend: "up",
    aiExplanation: "Your blood sugar is slightly high. This means we should monitor your diet more closely. Consider reducing sugary foods and increasing fiber intake."
  },
  {
    id: "2",
    name: "Total Cholesterol",
    nameVi: "Cholesterol toàn phần",
    value: "195",
    unit: "mg/dL",
    referenceRange: "< 200 mg/dL",
    status: "normal",
    trend: "down",
    aiExplanation: "Your cholesterol levels are within the healthy range. Great job maintaining your heart health! Continue with your current lifestyle habits."
  },
  {
    id: "3",
    name: "Blood Pressure",
    nameVi: "Huyết áp",
    value: "128/82",
    unit: "mmHg",
    referenceRange: "< 120/80 mmHg",
    status: "high",
    trend: "stable",
    aiExplanation: "Your blood pressure is slightly elevated. This is common and can be managed with lifestyle changes like reducing salt intake and regular exercise."
  },
  {
    id: "4",
    name: "Vitamin D",
    nameVi: "Vitamin D",
    value: "28",
    unit: "ng/mL",
    referenceRange: "30 - 100 ng/mL",
    status: "low",
    trend: "down",
    aiExplanation: "Your Vitamin D is a bit low. Consider spending more time outdoors or taking a supplement. This vitamin is important for bone health and immunity."
  },
]

const medications: Medication[] = [
  { id: "1", name: "Metformin", dosage: "500mg", frequency: "Twice daily", time: "8:00 AM", taken: true },
  { id: "2", name: "Lisinopril", dosage: "10mg", frequency: "Once daily", time: "9:00 AM", taken: true },
  { id: "3", name: "Vitamin D3", dosage: "2000 IU", frequency: "Once daily", time: "12:00 PM", taken: false },
  { id: "4", name: "Metformin", dosage: "500mg", frequency: "Twice daily", time: "8:00 PM", taken: false },
]

const generateCalendarDays = (): CalendarDay[] => {
  const days = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"]
  const today = 8 // April 8th
  const calendarDays: CalendarDay[] = []
  
  for (let i = -3; i <= 14; i++) {
    const date = today + i
    const dayIndex = (2 + i + 7) % 7 // Starting from Tuesday (April 8)
    calendarDays.push({
      date: date > 0 ? date : 30 + date, // Handle month overflow simply
      day: days[dayIndex],
      isToday: i === 0,
      hasFollowUp: date === 20,
      hasMedication: date >= 8 && date <= 30,
    })
  }
  
  return calendarDays
}

const statusConfig = {
  normal: {
    bg: "bg-emerald-500/10",
    text: "text-emerald-600",
    border: "border-emerald-500/20",
    label: "Normal",
  },
  high: {
    bg: "bg-amber-500/10",
    text: "text-amber-600",
    border: "border-amber-500/20",
    label: "High",
  },
  low: {
    bg: "bg-blue-500/10",
    text: "text-blue-600",
    border: "border-blue-500/20",
    label: "Low",
  },
  critical: {
    bg: "bg-red-500/10",
    text: "text-red-600",
    border: "border-red-500/20",
    label: "Critical",
  },
}

const TrendIcon = ({ trend }: { trend: string }) => {
  switch (trend) {
    case "up":
      return <TrendingUp className="h-4 w-4 text-amber-500" />
    case "down":
      return <TrendingDown className="h-4 w-4 text-emerald-500" />
    default:
      return <Minus className="h-4 w-4 text-muted-foreground" />
  }
}

export default function PostConsultationPage() {
  const [calendarDays] = useState<CalendarDay[]>(generateCalendarDays())
  const [calendarOffset, setCalendarOffset] = useState(0)
  const visibleDays = calendarDays.slice(calendarOffset + 3, calendarOffset + 10)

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
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-500/10">
                <FileText className="h-5 w-5 text-emerald-600" />
              </div>
              <div>
                <h1 className="text-lg font-semibold text-foreground">Post-Consultation Summary</h1>
                <p className="text-xs text-muted-foreground">April 8, 2026 - Dr. Tran Minh Duc</p>
              </div>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm" className="gap-2">
              <Download className="h-4 w-4" />
              <span className="hidden sm:inline">Download PDF</span>
            </Button>
            <Button variant="outline" size="sm" className="gap-2">
              <Share2 className="h-4 w-4" />
              <span className="hidden sm:inline">Share</span>
            </Button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
        {/* Section Title */}
        <div className="mb-6">
          <div className="flex items-center gap-3 mb-2">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10">
              <Sparkles className="h-5 w-5 text-primary" />
            </div>
            <div>
              <h2 className="text-xl font-semibold text-foreground">Your Lab Results Explained in Simple Terms</h2>
              <p className="text-sm text-muted-foreground">AI-powered explanations to help you understand your health</p>
            </div>
          </div>
        </div>

        {/* Lab Results - Two Column Layout */}
        <div className="grid gap-4 mb-8">
          {labResults.map((result) => (
            <Card key={result.id} className="overflow-hidden border-border/50 transition-all hover:border-primary/30 hover:shadow-md">
              <CardContent className="p-0">
                <div className="grid md:grid-cols-2">
                  {/* Left Column - Raw Medical Data */}
                  <div className="border-b border-border/50 p-5 md:border-b-0 md:border-r">
                    <div className="flex items-start justify-between mb-4">
                      <div>
                        <h3 className="text-lg font-semibold text-foreground">{result.name}</h3>
                        <p className="text-sm text-muted-foreground">{result.nameVi}</p>
                      </div>
                      <div className="flex items-center gap-2">
                        <TrendIcon trend={result.trend} />
                        <span className={`rounded-full px-2.5 py-1 text-xs font-medium ${statusConfig[result.status].bg} ${statusConfig[result.status].text}`}>
                          {statusConfig[result.status].label}
                        </span>
                      </div>
                    </div>
                    
                    <div className="flex items-baseline gap-2 mb-3">
                      <span className="text-4xl font-bold text-foreground">{result.value}</span>
                      <span className="text-lg text-muted-foreground">{result.unit}</span>
                    </div>
                    
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <Info className="h-4 w-4" />
                      <span>Reference Range: {result.referenceRange}</span>
                    </div>
                  </div>

                  {/* Right Column - AI Simplified Explanation */}
                  <div className="bg-gradient-to-br from-[oklch(0.95_0.02_200)] to-[oklch(0.98_0.01_200)] p-5">
                    <div className="flex items-center gap-2 mb-3">
                      <Sparkles className="h-4 w-4 text-primary" />
                      <span className="text-xs font-semibold uppercase tracking-wider text-primary">
                        AI Explanation
                      </span>
                    </div>
                    <p className="text-sm leading-relaxed text-foreground/80">
                      {result.aiExplanation}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Bottom Section - Calendar and Medications */}
        <div className="grid gap-6 lg:grid-cols-2 mb-8">
          {/* Upcoming Medications */}
          <Card className="border-border/50">
            <CardHeader className="pb-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-violet-500/10">
                    <Pill className="h-5 w-5 text-violet-600" />
                  </div>
                  <div>
                    <CardTitle className="text-base font-semibold">Upcoming Medications</CardTitle>
                    <p className="text-sm text-muted-foreground">Today&apos;s schedule</p>
                  </div>
                </div>
                <span className="rounded-full bg-primary/10 px-3 py-1 text-xs font-medium text-primary">
                  {medications.filter(m => !m.taken).length} remaining
                </span>
              </div>
            </CardHeader>
            <CardContent className="space-y-3">
              {medications.map((med) => (
                <div 
                  key={med.id} 
                  className={`flex items-center justify-between rounded-xl border p-4 transition-all ${
                    med.taken 
                      ? "border-emerald-500/20 bg-emerald-500/5" 
                      : "border-border/50 bg-secondary/30 hover:border-primary/30"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div className={`flex h-10 w-10 items-center justify-center rounded-full ${
                      med.taken ? "bg-emerald-500/10" : "bg-primary/10"
                    }`}>
                      {med.taken ? (
                        <CheckCircle2 className="h-5 w-5 text-emerald-500" />
                      ) : (
                        <Pill className="h-5 w-5 text-primary" />
                      )}
                    </div>
                    <div>
                      <p className={`font-medium ${med.taken ? "text-muted-foreground line-through" : "text-foreground"}`}>
                        {med.name}
                      </p>
                      <p className="text-sm text-muted-foreground">{med.dosage} - {med.frequency}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <Clock className="h-4 w-4 text-muted-foreground" />
                    <span className={med.taken ? "text-muted-foreground" : "text-foreground font-medium"}>
                      {med.time}
                    </span>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>

          {/* Next Follow-up Calendar */}
          <Card className="border-border/50">
            <CardHeader className="pb-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10">
                    <Calendar className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <CardTitle className="text-base font-semibold">Next Follow-up</CardTitle>
                    <p className="text-sm text-muted-foreground">April 20th, 2026</p>
                  </div>
                </div>
                <span className="rounded-full bg-amber-500/10 px-3 py-1 text-xs font-medium text-amber-600">
                  12 days away
                </span>
              </div>
            </CardHeader>
            <CardContent>
              {/* Horizontal Calendar */}
              <div className="mb-4">
                <div className="flex items-center justify-between mb-4">
                  <Button 
                    variant="ghost" 
                    size="icon"
                    className="h-8 w-8"
                    onClick={() => setCalendarOffset(Math.max(0, calendarOffset - 1))}
                    disabled={calendarOffset === 0}
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </Button>
                  <span className="text-sm font-medium text-foreground">April 2026</span>
                  <Button 
                    variant="ghost" 
                    size="icon"
                    className="h-8 w-8"
                    onClick={() => setCalendarOffset(Math.min(7, calendarOffset + 1))}
                    disabled={calendarOffset >= 7}
                  >
                    <ChevronRight className="h-4 w-4" />
                  </Button>
                </div>
                
                <div className="grid grid-cols-7 gap-2">
                  {visibleDays.map((day, index) => (
                    <div 
                      key={index}
                      className={`relative flex flex-col items-center rounded-xl p-3 transition-all cursor-pointer ${
                        day.isToday 
                          ? "bg-primary text-primary-foreground" 
                          : day.hasFollowUp
                          ? "bg-amber-500/10 border-2 border-amber-500/50 hover:bg-amber-500/20"
                          : "bg-secondary/30 hover:bg-secondary/50"
                      }`}
                    >
                      <span className={`text-xs font-medium ${day.isToday ? "text-primary-foreground/70" : "text-muted-foreground"}`}>
                        {day.day}
                      </span>
                      <span className={`text-lg font-semibold ${day.isToday ? "text-primary-foreground" : day.hasFollowUp ? "text-amber-600" : "text-foreground"}`}>
                        {day.date}
                      </span>
                      {day.hasMedication && !day.hasFollowUp && (
                        <span className="absolute bottom-1 h-1.5 w-1.5 rounded-full bg-violet-500" />
                      )}
                      {day.hasFollowUp && (
                        <span className="absolute -top-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-amber-500 text-[10px] font-bold text-white">
                          !
                        </span>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              {/* Follow-up Details */}
              <div className="rounded-xl border border-amber-500/20 bg-amber-500/5 p-4">
                <div className="flex items-start gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-amber-500/10">
                    <Calendar className="h-5 w-5 text-amber-600" />
                  </div>
                  <div className="flex-1">
                    <p className="font-medium text-foreground">Follow-up Appointment</p>
                    <p className="text-sm text-muted-foreground">April 20th, 2026 at 10:00 AM</p>
                    <p className="mt-2 text-sm text-muted-foreground">
                      With Dr. Tran Minh Duc - Gastroenterology Department
                    </p>
                  </div>
                  <Button size="sm" className="shrink-0 bg-primary text-primary-foreground hover:bg-primary/90">
                    Reschedule
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Disclaimer */}
        <Card className="border-amber-500/30 bg-amber-500/5">
          <CardContent className="p-4">
            <div className="flex items-start gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-amber-500/10">
                <AlertTriangle className="h-5 w-5 text-amber-600" />
              </div>
              <div>
                <p className="font-semibold text-amber-700">Important Disclaimer</p>
                <p className="mt-1 text-sm text-amber-700/80">
                  AI suggestions are for guidance only. Please follow your Doctor&apos;s official prescription. 
                  If you experience any unusual symptoms or have concerns about your medications, 
                  contact your healthcare provider immediately.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </main>
    </div>
  )
}
