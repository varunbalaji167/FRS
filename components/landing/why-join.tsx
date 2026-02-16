import React from "react"
import {
  Microscope,
  Banknote,
  Users,
  FlaskConical,
  TreePine,
  GraduationCap,
} from "lucide-react"
import { whyJoinReasons } from "@/lib/mock-data"

const iconMap: Record<string, React.ElementType> = {
  microscope: Microscope,
  banknote: Banknote,
  users: Users,
  "flask-conical": FlaskConical,
  "tree-pine": TreePine,
  "graduation-cap": GraduationCap,
}

export function WhyJoin() {
  return (
    <section className="bg-secondary/50">
      <div className="mx-auto max-w-7xl px-4 py-20 lg:px-8">
        <div className="text-center mb-12">
          <p className="text-sm font-semibold uppercase tracking-widest text-primary">
            Why IIT Indore
          </p>
          <h2 className="mt-2 font-serif text-3xl font-bold tracking-tight text-foreground">
            Why Join Us
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-muted-foreground leading-relaxed">
            Discover what makes IIT Indore one of the most sought-after destinations for
            academic excellence and research innovation in India.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {whyJoinReasons.map((reason) => {
            const Icon = iconMap[reason.icon] || GraduationCap
            return (
              <div
                key={reason.id}
                className="group rounded-xl border border-border bg-card p-6 transition-all hover:border-primary/30 hover:shadow-md"
              >
                <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-lg bg-primary/10">
                  <Icon className="h-5 w-5 text-primary" />
                </div>
                <h3 className="font-semibold text-foreground">{reason.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
                  {reason.description}
                </p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
