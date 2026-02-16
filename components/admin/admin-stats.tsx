import {
  FileText,
  Clock,
  CheckCircle2,
  CalendarCheck,
  XCircle,
  Briefcase,
  Building2,
  TrendingUp,
} from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"

interface AdminStatsProps {
  stats: {
    totalApplications: number
    pendingReview: number
    shortlisted: number
    interviewsScheduled: number
    rejected: number
    positionsOpen: number
    departmentsHiring: number
    avgReviewScore: number
  }
}

export function AdminStats({ stats }: AdminStatsProps) {
  const items = [
    {
      label: "Total Applications",
      value: stats.totalApplications,
      icon: FileText,
      color: "text-primary",
      bg: "bg-primary/10",
    },
    {
      label: "Pending Review",
      value: stats.pendingReview,
      icon: Clock,
      color: "text-amber-600",
      bg: "bg-amber-50",
    },
    {
      label: "Shortlisted",
      value: stats.shortlisted,
      icon: CheckCircle2,
      color: "text-emerald-600",
      bg: "bg-emerald-50",
    },
    {
      label: "Interviews Scheduled",
      value: stats.interviewsScheduled,
      icon: CalendarCheck,
      color: "text-blue-600",
      bg: "bg-blue-50",
    },
    {
      label: "Rejected",
      value: stats.rejected,
      icon: XCircle,
      color: "text-red-600",
      bg: "bg-red-50",
    },
    {
      label: "Open Positions",
      value: stats.positionsOpen,
      icon: Briefcase,
      color: "text-primary",
      bg: "bg-primary/10",
    },
    {
      label: "Departments Hiring",
      value: stats.departmentsHiring,
      icon: Building2,
      color: "text-slate-600",
      bg: "bg-slate-100",
    },
    {
      label: "Avg Review Score",
      value: `${stats.avgReviewScore}/100`,
      icon: TrendingUp,
      color: "text-emerald-600",
      bg: "bg-emerald-50",
    },
  ]

  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {items.map((item) => (
        <Card key={item.label} className="border border-border">
          <CardContent className="p-5">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs text-muted-foreground">{item.label}</p>
                <p className="text-2xl font-bold text-foreground mt-1">{item.value}</p>
              </div>
              <div className={`flex h-10 w-10 items-center justify-center rounded-lg ${item.bg}`}>
                <item.icon className={`h-5 w-5 ${item.color}`} />
              </div>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
