import { CheckCircle2, Circle, Clock } from "lucide-react"
import { timelineEvents } from "@/lib/mock-data"
import { cn } from "@/lib/utils"

const statusConfig = {
  completed: {
    icon: CheckCircle2,
    dotClass: "bg-emerald-500",
    lineClass: "bg-emerald-500",
    textClass: "text-emerald-700",
    label: "Completed",
  },
  active: {
    icon: Clock,
    dotClass: "bg-primary",
    lineClass: "bg-primary",
    textClass: "text-primary",
    label: "In Progress",
  },
  upcoming: {
    icon: Circle,
    dotClass: "bg-muted-foreground/30",
    lineClass: "bg-border",
    textClass: "text-muted-foreground",
    label: "Upcoming",
  },
}

export function RecruitmentTimeline() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-20 lg:px-8">
      <div className="text-center mb-12">
        <p className="text-sm font-semibold uppercase tracking-widest text-primary">
          Timeline
        </p>
        <h2 className="mt-2 font-serif text-3xl font-bold tracking-tight text-foreground">
          Recruitment Timeline
        </h2>
        <p className="mx-auto mt-4 max-w-2xl text-muted-foreground leading-relaxed">
          Key dates and milestones for the 2026-27 faculty recruitment cycle.
        </p>
      </div>

      <div className="relative mx-auto max-w-3xl">
        {timelineEvents.map((event, index) => {
          const config = statusConfig[event.status]
          const Icon = config.icon
          const isLast = index === timelineEvents.length - 1

          return (
            <div key={event.id} className="relative flex gap-6 pb-10 last:pb-0">
              {/* Vertical line */}
              {!isLast && (
                <div
                  className={cn(
                    "absolute left-[17px] top-10 w-0.5 bottom-0",
                    config.lineClass
                  )}
                />
              )}

              {/* Dot */}
              <div className="relative z-10 flex shrink-0">
                <div
                  className={cn(
                    "flex h-9 w-9 items-center justify-center rounded-full border-2 bg-card",
                    event.status === "completed"
                      ? "border-emerald-500"
                      : event.status === "active"
                        ? "border-primary"
                        : "border-muted-foreground/30"
                  )}
                >
                  <Icon
                    className={cn(
                      "h-4 w-4",
                      event.status === "completed"
                        ? "text-emerald-500"
                        : event.status === "active"
                          ? "text-primary"
                          : "text-muted-foreground/50"
                    )}
                  />
                </div>
              </div>

              {/* Content */}
              <div
                className={cn(
                  "flex-1 rounded-xl border p-5 transition-all",
                  event.status === "active"
                    ? "border-primary/30 bg-accent shadow-sm"
                    : "border-border bg-card"
                )}
              >
                <div className="flex flex-wrap items-center gap-2 mb-1">
                  <span className={cn("text-xs font-semibold uppercase tracking-wider", config.textClass)}>
                    {config.label}
                  </span>
                </div>
                <h3 className="font-semibold text-foreground">{event.title}</h3>
                <p className="mt-0.5 text-sm font-medium text-primary">{event.date}</p>
                <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
                  {event.description}
                </p>
              </div>
            </div>
          )
        })}
      </div>
    </section>
  )
}
