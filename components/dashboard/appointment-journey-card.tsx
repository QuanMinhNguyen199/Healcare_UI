"use client"

import { Calendar, Clock, MapPin, Check, CircleDot } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"

const journeySteps = [
  {
    id: 1,
    title: "Appointment Booked",
    subtitle: "Dr. Tran Minh - Cardiology",
    time: "Apr 5, 2026",
    status: "completed",
  },
  {
    id: 2,
    title: "Pre-visit Checklist",
    subtitle: "Forms & documents ready",
    time: "Completed",
    status: "completed",
  },
  {
    id: 3,
    title: "Upcoming Visit",
    subtitle: "Building A, Floor 3, Room 302",
    time: "Apr 12, 9:00 AM",
    status: "current",
  },
  {
    id: 4,
    title: "Follow-up Care",
    subtitle: "Post-visit recommendations",
    time: "Pending",
    status: "upcoming",
  },
]

export function AppointmentJourneyCard() {
  return (
    <Card className="group overflow-hidden border-border/50 bg-card transition-all duration-300 hover:border-primary/30 hover:shadow-lg hover:shadow-primary/5">
      <CardHeader className="pb-4">
        <div className="flex items-start justify-between">
          <div className="flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[oklch(0.85_0.08_200)]">
              <Calendar className="h-6 w-6 text-[oklch(0.35_0.1_240)]" />
            </div>
            <div>
              <CardTitle className="text-lg font-semibold">My Appointment Journey</CardTitle>
              <p className="text-sm text-muted-foreground">Track your healthcare path</p>
            </div>
          </div>
          <span className="rounded-full bg-green-500/10 px-3 py-1 text-xs font-medium text-green-600">
            On Track
          </span>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Visual Timeline */}
        <div className="relative">
          {journeySteps.map((step, index) => (
            <div key={step.id} className="relative flex gap-4 pb-6 last:pb-0">
              {/* Timeline line */}
              {index < journeySteps.length - 1 && (
                <div 
                  className={`absolute left-[15px] top-8 h-[calc(100%-16px)] w-0.5 ${
                    step.status === "completed" ? "bg-primary" : "bg-border"
                  }`}
                />
              )}
              
              {/* Status indicator */}
              <div className="relative z-10 flex-shrink-0">
                {step.status === "completed" ? (
                  <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary">
                    <Check className="h-4 w-4 text-primary-foreground" />
                  </div>
                ) : step.status === "current" ? (
                  <div className="flex h-8 w-8 items-center justify-center rounded-full border-2 border-primary bg-card">
                    <div className="h-3 w-3 animate-pulse rounded-full bg-primary" />
                  </div>
                ) : (
                  <div className="flex h-8 w-8 items-center justify-center rounded-full border-2 border-border bg-card">
                    <CircleDot className="h-4 w-4 text-muted-foreground" />
                  </div>
                )}
              </div>

              {/* Content */}
              <div className={`flex-1 ${step.status === "current" ? "rounded-lg border border-primary/20 bg-primary/5 p-3 -my-1" : ""}`}>
                <div className="flex items-start justify-between">
                  <div>
                    <p className={`font-medium ${step.status === "upcoming" ? "text-muted-foreground" : "text-foreground"}`}>
                      {step.title}
                    </p>
                    <p className="text-sm text-muted-foreground">{step.subtitle}</p>
                  </div>
                  <span className={`text-xs ${step.status === "current" ? "font-semibold text-primary" : "text-muted-foreground"}`}>
                    {step.time}
                  </span>
                </div>
                
                {step.status === "current" && (
                  <div className="mt-3 flex items-center gap-4 text-xs text-muted-foreground">
                    <span className="flex items-center gap-1">
                      <Clock className="h-3.5 w-3.5" />
                      In 4 days
                    </span>
                    <span className="flex items-center gap-1">
                      <MapPin className="h-3.5 w-3.5" />
                      Vinmec Times City
                    </span>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>

        <div className="flex gap-2">
          <Button variant="outline" className="flex-1">
            Reschedule
          </Button>
          <Button className="flex-1 bg-primary text-primary-foreground hover:bg-primary/90">
            View Details
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}
