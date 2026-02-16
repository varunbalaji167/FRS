import React from "react"
import { cn } from "@/lib/utils"
import { Clock, CheckCircle2, FileSearch, CalendarCheck, XCircle } from "lucide-react"
import type { Application } from "@/lib/mock-data"

const statusConfig: Record<
  Application["status"],
  { color: string; bgColor: string; borderColor: string; icon: React.ElementType; label: string }
> = {
  Submitted: {
    color: "text-blue-700",
    bgColor: "bg-blue-50",
    borderColor: "border-blue-200",
    icon: Clock,
    label: "Submitted",
  },
  "Under Review": {
    color: "text-amber-700",
    bgColor: "bg-amber-50",
    borderColor: "border-amber-200",
    icon: FileSearch,
    label: "Under Review",
  },
  Shortlisted: {
    color: "text-emerald-700",
    bgColor: "bg-emerald-50",
    borderColor: "border-emerald-200",
    icon: CheckCircle2,
    label: "Shortlisted",
  },
  "Interview Scheduled": {
    color: "text-indigo-700",
    bgColor: "bg-indigo-50",
    borderColor: "border-indigo-200",
    icon: CalendarCheck,
    label: "Interview Scheduled",
  },
  Rejected: {
    color: "text-red-700",
    bgColor: "bg-red-50",
    borderColor: "border-red-200",
    icon: XCircle,
    label: "Rejected",
  },
}

interface StatusBadgeProps {
  status: Application["status"]
}

export function StatusBadge({ status }: StatusBadgeProps) {
  const config = statusConfig[status]
  const Icon = config.icon

  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-semibold",
        config.color,
        config.bgColor,
        config.borderColor
      )}
    >
      <Icon className="h-3.5 w-3.5" />
      {config.label}
    </span>
  )
}
