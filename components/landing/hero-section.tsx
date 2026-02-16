import Link from "next/link"
import { ArrowRight, Briefcase, Building2, Users } from "lucide-react"
import { Button } from "@/components/ui/button"
import { portalStats } from "@/lib/mock-data"

export function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-primary">
      {/* Subtle geometric pattern */}
      <div className="absolute inset-0 opacity-[0.04]">
        <div className="absolute top-0 right-0 w-96 h-96 rounded-full border border-primary-foreground/30 -translate-y-1/2 translate-x-1/3" />
        <div className="absolute bottom-0 left-0 w-[500px] h-[500px] rounded-full border border-primary-foreground/20 translate-y-1/2 -translate-x-1/4" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 py-20 lg:px-8 lg:py-28">
        <div className="max-w-3xl">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-primary-foreground/20 bg-primary-foreground/10 px-4 py-1.5 text-xs font-medium text-primary-foreground/90">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
            Applications Open for 2026-27 Academic Year
          </div>

          <h1 className="text-balance font-serif text-4xl font-bold tracking-tight text-primary-foreground md:text-5xl lg:text-6xl">
            Shape the Future of Technology & Research
          </h1>

          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-primary-foreground/75">
            Join one of India&apos;s premier institutions of higher learning. IIT Indore is seeking
            exceptional scholars and researchers to join our distinguished faculty across multiple disciplines.
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <Button
              asChild
              size="lg"
              className="bg-primary-foreground text-primary hover:bg-primary-foreground/90 font-semibold"
            >
              <Link href="/jobs">
                View Current Openings
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
            <Button
              asChild
              variant="outline"
              size="lg"
              className="border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10 bg-transparent"
            >
              <Link href="/login">Sign In / Register</Link>
            </Button>
          </div>
        </div>

        {/* Stats */}
        <div className="mt-16 grid grid-cols-2 gap-4 sm:grid-cols-4">
          {[
            { icon: Briefcase, label: "Open Positions", value: portalStats.totalOpenings },
            { icon: Building2, label: "Departments", value: portalStats.departments },
            { icon: Users, label: "Applications", value: `${portalStats.applicationsReceived}+` },
            { icon: Users, label: "Shortlisted", value: portalStats.shortlisted },
          ].map((stat) => (
            <div
              key={stat.label}
              className="rounded-xl border border-primary-foreground/10 bg-primary-foreground/5 p-5"
            >
              <stat.icon className="mb-2 h-5 w-5 text-primary-foreground/60" />
              <p className="text-2xl font-bold text-primary-foreground">{stat.value}</p>
              <p className="text-xs text-primary-foreground/60">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
