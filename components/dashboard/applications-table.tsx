"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { StatusBadge } from "@/components/dashboard/status-badge"
import { Progress } from "@/components/ui/progress"
import type { Application } from "@/lib/mock-data"
import { Search, Eye, ExternalLink } from "lucide-react"

interface ApplicationsTableProps {
  applications: Application[]
}

export function ApplicationsTable({ applications }: ApplicationsTableProps) {
  const [search, setSearch] = useState("")
  const [statusFilter, setStatusFilter] = useState("all")

  const filtered = applications.filter((app) => {
    const matchesSearch =
      !search ||
      app.candidateName.toLowerCase().includes(search.toLowerCase()) ||
      app.referenceNumber.toLowerCase().includes(search.toLowerCase()) ||
      app.department.toLowerCase().includes(search.toLowerCase())

    const matchesStatus =
      statusFilter === "all" || app.status === statusFilter

    return matchesSearch && matchesStatus
  })

  return (
    <Card className="border border-border">
      <CardHeader className="pb-4">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <CardTitle className="text-lg font-semibold">Applications</CardTitle>
          <div className="flex gap-3">
            <div className="relative flex-1 sm:w-64">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                placeholder="Search by name or reference..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="pl-9 h-9"
              />
            </div>
            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger className="w-40 h-9">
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
        </div>
      </CardHeader>
      <CardContent>
        {/* Desktop Table */}
        <div className="hidden lg:block overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border">
                <th className="pb-3 text-left font-semibold text-muted-foreground">Candidate</th>
                <th className="pb-3 text-left font-semibold text-muted-foreground">Position</th>
                <th className="pb-3 text-left font-semibold text-muted-foreground">Department</th>
                <th className="pb-3 text-left font-semibold text-muted-foreground">Applied</th>
                <th className="pb-3 text-left font-semibold text-muted-foreground">Status</th>
                <th className="pb-3 text-left font-semibold text-muted-foreground">Completion</th>
                <th className="pb-3 text-right font-semibold text-muted-foreground">Action</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((app) => (
                <tr key={app.id} className="border-b border-border last:border-0 hover:bg-accent/50 transition-colors">
                  <td className="py-4">
                    <div>
                      <p className="font-medium text-foreground">{app.candidateName}</p>
                      <p className="text-xs text-muted-foreground">{app.referenceNumber}</p>
                    </div>
                  </td>
                  <td className="py-4 text-muted-foreground">{app.position}</td>
                  <td className="py-4 text-muted-foreground">{app.department}</td>
                  <td className="py-4 text-muted-foreground">
                    {new Date(app.appliedDate).toLocaleDateString("en-IN", {
                      day: "numeric",
                      month: "short",
                    })}
                  </td>
                  <td className="py-4">
                    <StatusBadge status={app.status} />
                  </td>
                  <td className="py-4">
                    <div className="flex items-center gap-2 w-28">
                      <Progress value={app.completionPercentage} className="h-1.5" />
                      <span className="text-xs text-muted-foreground w-8">{app.completionPercentage}%</span>
                    </div>
                  </td>
                  <td className="py-4 text-right">
                    <Button variant="ghost" size="sm" className="h-8 text-primary">
                      <Eye className="h-4 w-4 mr-1" />
                      View
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Mobile Cards */}
        <div className="lg:hidden space-y-3">
          {filtered.map((app) => (
            <div
              key={app.id}
              className="rounded-lg border border-border p-4 hover:bg-accent/50 transition-colors"
            >
              <div className="flex items-start justify-between mb-3">
                <div>
                  <p className="font-medium text-foreground">{app.candidateName}</p>
                  <p className="text-xs text-muted-foreground mt-0.5">{app.referenceNumber}</p>
                </div>
                <StatusBadge status={app.status} />
              </div>
              <div className="grid grid-cols-2 gap-2 text-xs text-muted-foreground mb-3">
                <div>
                  <span className="font-medium text-foreground">Position:</span> {app.position}
                </div>
                <div>
                  <span className="font-medium text-foreground">Dept:</span> {app.department}
                </div>
                <div>
                  <span className="font-medium text-foreground">Applied:</span>{" "}
                  {new Date(app.appliedDate).toLocaleDateString("en-IN", {
                    day: "numeric",
                    month: "short",
                  })}
                </div>
                <div>
                  <span className="font-medium text-foreground">Completion:</span> {app.completionPercentage}%
                </div>
              </div>
              <div className="flex items-center gap-2">
                <Progress value={app.completionPercentage} className="h-1.5 flex-1" />
                <Button variant="ghost" size="sm" className="h-7 text-xs text-primary shrink-0">
                  <ExternalLink className="h-3.5 w-3.5 mr-1" />
                  View
                </Button>
              </div>
            </div>
          ))}
        </div>

        {filtered.length === 0 && (
          <div className="py-12 text-center">
            <p className="text-muted-foreground">No applications match your search.</p>
          </div>
        )}

        <div className="mt-4 pt-4 border-t border-border text-xs text-muted-foreground">
          Showing {filtered.length} of {applications.length} applications
        </div>
      </CardContent>
    </Card>
  )
}
