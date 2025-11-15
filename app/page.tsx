import { Button } from "@/components/ui/button"
import { ArrowUpRight, ShieldCheck, Sparkles, Users } from "lucide-react"
import Link from "next/link"

const features = [
  {
    title: "AI restaurant matching",
    description: "Surface the best-fit donors based on cuisine, volume, and distance within seconds.",
    icon: Sparkles,
  },
  {
    title: "Agentic outreach",
    description: "Simulate calling, emailing, and follow-ups so your team can stay focused on deliveries.",
    icon: ShieldCheck,
  },
  {
    title: "Impact analytics",
    description: "Track meals served, pickups completed, and pounds rescued in a single dashboard.",
    icon: Users,
  },
]

const liveFlowItems = [
  { label: "Giuseppe's", mode: "Email" },
  { label: "Fresh & Greens", mode: "Call" },
  { label: "Golden Dragon", mode: "SMS" },
  { label: "Sunset Bistro", mode: "Email" },
  { label: "Bella Pasta", mode: "Call" },
  { label: "Taco Heaven", mode: "SMS" },
]

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-white via-slate-50 to-background">
      <header className="relative isolate overflow-hidden border-b border-border bg-card/40">
        <div className="absolute inset-0 opacity-85 pointer-events-none bg-[radial-gradient(circle_at_top,_rgba(148,163,184,0.25),_transparent_55%)]" />
        <div className="absolute inset-0 pointer-events-none bg-gradient-to-br from-white via-slate-100/90 to-white/60" />
        <div className="absolute inset-0 pointer-events-none">
          <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <pattern id="grid" width="120" height="120" patternUnits="userSpaceOnUse">
                <path d="M 120 0 L 0 0 0 120" fill="none" stroke="rgba(148,163,184,0.1)" strokeWidth="1" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#grid)" />
          </svg>
        </div>
        <div className="absolute -top-32 left-1/4 h-64 w-64 rounded-full bg-primary/20 blur-3xl" />
        <div className="absolute top-0 right-0 h-72 w-72 rounded-full bg-orange-400/10 blur-3xl" />

        <div className="relative max-w-5xl mx-auto px-4 py-20 sm:py-24 space-y-8 text-left">
          <p className="text-sm font-medium uppercase tracking-wider text-primary">FoodBridge Platform</p>
          <h1 className="text-4xl sm:text-5xl font-bold text-card-foreground leading-tight">
            Power your restaurant donor partnerships with AI agents.
          </h1>
          <p className="text-lg text-muted-foreground max-w-3xl">
            Discover, contact, and coordinate with generous restaurant partners while FoodBridge handles the data,
            logistics, and agentic outreach behind the scenes.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 sm:items-center">
            <Button size="lg" className="gap-2" asChild>
              <Link href="/sign-in">
                Sign in
                <ArrowUpRight className="w-4 h-4" />
              </Link>
            </Button>
            <Button size="lg" variant="outline" className="gap-2" asChild>
              <Link href="/sign-in#demo">Preview dashboard</Link>
            </Button>
          </div>
          <div className="overflow-hidden rounded-3xl border border-border bg-background/70 backdrop-blur p-4 shadow-2xl shadow-primary/10 mt-4">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-3">
              <div>
                <p className="text-xs uppercase text-muted-foreground tracking-wide">Live signal</p>
                <p className="text-card-foreground font-semibold">Agentic outreach running with 5 restaurants</p>
              </div>
              <p className="text-muted-foreground text-sm">Next pickup confirmed from Sunset Bistro - 2:30 PM</p>
            </div>
            <div className="overflow-hidden rounded-2xl border border-border/60 bg-muted/40">
              <div className="signal-flow-track flex gap-3 py-3 px-4 w-max">
                {[...liveFlowItems, ...liveFlowItems].map((item, index) => (
                  <span
                    key={`${item.label}-${index}`}
                    className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-gradient-to-r from-primary/20 via-secondary/20 to-primary/10 text-xs font-medium text-card-foreground shadow-inner shadow-black/5 border border-border/80"
                  >
                    <span className="h-2 w-2 rounded-full bg-primary" />
                    {item.label}
                    <span className="text-muted-foreground text-[11px]">{item.mode}</span>
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="relative max-w-5xl mx-auto px-4 pb-16 -mt-6" />
      </header>

      <main className="max-w-6xl mx-auto px-4 py-16 space-y-12">
        <section className="grid gap-6 md:grid-cols-3">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="border border-border rounded-2xl p-6 bg-card/60 backdrop-blur shadow-inner shadow-black/5 hover:border-border/70 transition-colors"
            >
              <div className="w-10 h-10 rounded-full bg-primary/15 text-primary flex items-center justify-center mb-4">
                <feature.icon className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-semibold text-card-foreground mb-2">{feature.title}</h3>
              <p className="text-sm text-muted-foreground">{feature.description}</p>
            </div>
          ))}
        </section>

        <section className="border border-border rounded-3xl p-8 bg-card/70 backdrop-blur-md relative overflow-hidden">
          <div className="absolute inset-0 bg-[radial-gradient(circle,_rgba(124,58,237,0.06),_transparent_50%)] pointer-events-none" />
          <div className="grid gap-8 lg:grid-cols-2 items-center">
            <div className="space-y-4">
              <p className="text-sm font-medium uppercase tracking-wider text-primary/80">Built for food-rescue teams</p>
              <h2 className="text-3xl font-bold text-card-foreground">Less busywork, more meals delivered.</h2>
              <p className="text-muted-foreground">
                FoodBridge keeps intake preferences, contact attempts, and donation history aligned so your team can
                focus on the community impact. Every screen uses the same sleek experience as the dashboard you know.
              </p>
            </div>
            <div className="space-y-4">
              <div className="rounded-2xl border border-border p-4 bg-background">
                <p className="text-xs text-muted-foreground mb-1">Next actions</p>
                <p className="text-card-foreground font-semibold">Agent matching: 4 new leads powering the pipeline</p>
                <p className="text-muted-foreground text-sm">All preferences synced from your organization profile.</p>
              </div>
              <div className="rounded-2xl border border-border p-4 bg-background">
                <p className="text-xs text-muted-foreground mb-1">AI-assisted follow-up</p>
                <p className="text-card-foreground font-semibold">Phone concierge is contacting Fresh & Greens Market</p>
                <p className="text-muted-foreground text-sm">You'll see outcomes in the Contacted workspace instantly.</p>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  )
}







