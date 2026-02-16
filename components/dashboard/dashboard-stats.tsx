import { FileText, Clock, CheckCircle2, CalendarCheck } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import type { Application } from "@/lib/mock-data"

interface DashboardStatsProps {
  applications: Application[]
}

export function DashboardStats({ applications }: DashboardStatsProps) {
  const total = applications.length
  const underReview = applications.filter((a) => a.status === "Under Review").length
  const shortlisted = applications.filter((a) => a.status === "Shortlisted").length
  const interview = applications.filter((a) => a.status === "Interview Scheduled").length

  const stats = [
    {
      label: "Total Applications",
      value: total,
      icon: FileText,
      color: "text-primary",
      bg: "bg-primary/10",
    },
    {
      label: "Under Review",
      value: underReview,
      icon: Clock,
      color: "text-amber-600",
      bg: "bg-amber-50",
    },
    {
      label: "Shortlisted",
      value: shortlisted,
      icon: CheckCircle2,
      color: "text-emerald-600",
      bg: "bg-emerald-50",
    },
    {
      label: "Interviews",
      value: interview,
      icon: CalendarCheck,
      color: "text-indigo-600",
      bg: "bg-indigo-50",
    },
  ]

  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {stats.map((stat) => (
        <Card key={stat.label} className="border border-border">
          <CardContent className="p-5">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">{stat.label}</p>
                <p className="text-3xl font-bold text-foreground mt-1">{stat.value}</p>
              </div>
              <div className={`flex h-11 w-11 items-center justify-center rounded-lg ${stat.bg}`}>
                <stat.icon className={`h-5 w-5 ${stat.color}`} />
              </div>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
