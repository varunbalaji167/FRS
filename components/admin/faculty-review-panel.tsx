"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { StatusBadge } from "@/components/dashboard/status-badge"
import {
  Search,
  Eye,
  BookOpen,
  Award,
  Calendar,
  MessageSquare,
  ChevronDown,
  ChevronUp,
} from "lucide-react"
import type { FacultyReviewItem } from "@/lib/mock-data"

interface FacultyReviewPanelProps {
  reviews: FacultyReviewItem[]
}

export function FacultyReviewPanel({ reviews }: FacultyReviewPanelProps) {
  const [search, setSearch] = useState("")
  const [statusFilter, setStatusFilter] = useState("all")
  const [expandedId, setExpandedId] = useState<string | null>(null)

  const filtered = reviews.filter((r) => {
    const matchesSearch =
      !search ||
      r.candidateName.toLowerCase().includes(search.toLowerCase()) ||
      r.department.toLowerCase().includes(search.toLowerCase())
    const matchesStatus = statusFilter === "all" || r.status === statusFilter
    return matchesSearch && matchesStatus
  })

  return (
    <Card className="border border-border">
      <CardHeader className="pb-4">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <CardTitle className="text-lg font-semibold text-foreground">Faculty Review Panel</CardTitle>
            <p className="text-sm text-muted-foreground mt-1">
              Evaluate candidates, review metrics, and manage interview schedules.
            </p>
          </div>
          <Badge variant="secondary" className="w-fit text-xs">
            {filtered.length} Candidate{filtered.length !== 1 ? "s" : ""}
          </Badge>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row mt-2">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              placeholder="Search candidates or departments..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-9 h-9"
            />
          </div>
          <Select value={statusFilter} onValueChange={setStatusFilter}>
            <SelectTrigger className="w-full sm:w-44 h-9">
              <SelectValue placeholder="All Status" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Status</SelectItem>
              <SelectItem value="Submitted">Submitted</SelectItem>
              <SelectItem value="Under Review">Under Review</SelectItem>
              <SelectItem value="Shortlisted">Shortlisted</SelectItem>
              <SelectItem value="Interview Scheduled">Interview</SelectItem>
              <SelectItem value="Rejected">Rejected</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </CardHeader>
      <CardContent>
        <div className="flex flex-col gap-3">
          {filtered.map((review) => {
            const isExpanded = expandedId === review.id
            return (
              <div
                key={review.id}
                className="rounded-xl border border-border bg-card transition-shadow hover:shadow-sm"
              >
                {/* Main Row */}
                <div className="flex flex-col gap-3 p-4 sm:flex-row sm:items-center sm:justify-between">
                  <div className="flex items-center gap-4 min-w-0">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary font-bold text-sm">
                      {review.candidateName
                        .split(" ")
                        .slice(1)
                        .map((n) => n[0])
                        .join("")}
                    </div>
                    <div className="min-w-0">
                      <p className="font-semibold text-foreground text-sm truncate">{review.candidateName}</p>
                      <p className="text-xs text-muted-foreground truncate">
                        {review.position} &middot; {review.department}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 flex-wrap">
                    {/* Score Pill */}
                    {review.reviewScore !== null ? (
                      <div
                        className={`flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-bold ${
                          review.reviewScore >= 80
                            ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
                            : review.reviewScore >= 60
                              ? "bg-amber-50 text-amber-700 border border-amber-200"
                              : "bg-red-50 text-red-700 border border-red-200"
                        }`}
                      >
                        <Award className="h-3 w-3" />
                        {review.reviewScore}/100
                      </div>
                    ) : (
                      <span className="text-xs text-muted-foreground italic">Pending review</span>
                    )}
                    <StatusBadge status={review.status} />
                    <Button
                      variant="ghost"
                      size="sm"
                      className="h-8 text-muted-foreground"
                      onClick={() => setExpandedId(isExpanded ? null : review.id)}
                    >
                      {isExpanded ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
                    </Button>
                  </div>
                </div>

                {/* Expanded Detail */}
                {isExpanded && (
                  <div className="border-t border-border bg-muted/30 p-4">
                    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                      <div className="flex items-start gap-2">
                        <BookOpen className="h-4 w-4 text-primary mt-0.5 shrink-0" />
                        <div>
                          <p className="text-xs font-medium text-foreground">Publications</p>
                          <p className="text-sm text-muted-foreground">
                            {review.publications} papers &middot; h-index: {review.hIndex}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-start gap-2">
                        <Award className="h-4 w-4 text-primary mt-0.5 shrink-0" />
                        <div>
                          <p className="text-xs font-medium text-foreground">Experience</p>
                          <p className="text-sm text-muted-foreground">{review.experience}</p>
                        </div>
                      </div>
                      <div className="flex items-start gap-2">
                        <Calendar className="h-4 w-4 text-primary mt-0.5 shrink-0" />
                        <div>
                          <p className="text-xs font-medium text-foreground">Interview Date</p>
                          <p className="text-sm text-muted-foreground">
                            {review.interviewDate
                              ? new Date(review.interviewDate).toLocaleDateString("en-IN", {
                                  day: "numeric",
                                  month: "long",
                                  year: "numeric",
                                })
                              : "Not scheduled"}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-start gap-2">
                        <Eye className="h-4 w-4 text-primary mt-0.5 shrink-0" />
                        <div>
                          <p className="text-xs font-medium text-foreground">Reviewed By</p>
                          <p className="text-sm text-muted-foreground">{review.reviewedBy || "Pending"}</p>
                        </div>
                      </div>
                    </div>

                    {review.remarks && (
                      <div className="mt-4 flex items-start gap-2 rounded-lg bg-card border border-border p-3">
                        <MessageSquare className="h-4 w-4 text-muted-foreground mt-0.5 shrink-0" />
                        <div>
                          <p className="text-xs font-medium text-foreground">Remarks</p>
                          <p className="text-sm text-muted-foreground mt-0.5">{review.remarks}</p>
                        </div>
                      </div>
                    )}

                    <div className="mt-4 flex gap-2">
                      <Button size="sm" className="h-8 text-xs">
                        <Eye className="h-3.5 w-3.5" />
                        View Full Profile
                      </Button>
                      <Button size="sm" variant="outline" className="h-8 text-xs bg-transparent">
                        Schedule Interview
                      </Button>
                    </div>
                  </div>
                )}
              </div>
            )
          })}
        </div>

        {filtered.length === 0 && (
          <div className="py-12 text-center">
            <p className="text-muted-foreground">No candidates match your search criteria.</p>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
