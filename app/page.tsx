import { Header } from "@/components/dashboard/header"
import { WelcomeSection } from "@/components/dashboard/welcome-section"
import { SymptomCheckerCard } from "@/components/dashboard/symptom-checker-card"
import { AppointmentJourneyCard } from "@/components/dashboard/appointment-journey-card"
import { ResultsExplainedCard } from "@/components/dashboard/results-explained-card"
import { AIChatbot } from "@/components/dashboard/ai-chatbot"

export default function HealthcareDashboard() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        {/* Welcome Section */}
        <WelcomeSection />

        {/* Feature Cards Grid */}
        <section className="mt-8">
          <div className="mb-6 flex items-center justify-between">
            <div>
              <h2 className="text-2xl font-bold tracking-tight text-foreground">
                Your Health Hub
              </h2>
              <p className="text-muted-foreground">
                Quick access to your healthcare tools
              </p>
            </div>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            <SymptomCheckerCard />
            <AppointmentJourneyCard />
            <ResultsExplainedCard />
          </div>
        </section>

        {/* Quick Stats */}
        <section className="mt-8 rounded-2xl border border-border/50 bg-card p-6">
          <h3 className="mb-4 text-lg font-semibold text-foreground">Health Overview</h3>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { label: "Upcoming Appointments", value: "2", change: "+1 this week" },
              { label: "Pending Results", value: "3", change: "New results available" },
              { label: "Health Score", value: "85%", change: "+5% from last month" },
              { label: "Active Prescriptions", value: "1", change: "Refill due in 10 days" },
            ].map((stat) => (
              <div
                key={stat.label}
                className="rounded-xl border border-border/50 bg-secondary/30 p-4 transition-all hover:border-primary/30 hover:bg-secondary/50"
              >
                <p className="text-sm text-muted-foreground">{stat.label}</p>
                <p className="mt-1 text-3xl font-bold text-foreground">{stat.value}</p>
                <p className="mt-1 text-xs text-primary">{stat.change}</p>
              </div>
            ))}
          </div>
        </section>
      </main>

      {/* Floating AI Chatbot */}
      <AIChatbot />
    </div>
  )
}
