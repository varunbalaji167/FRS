"use client";

import { useEffect } from "react";
import { useSession } from "next-auth/react";
import { toast } from "sonner";
import { AdminStats } from "@/components/admin/admin-stats";
import { FacultyReviewPanel } from "@/components/admin/faculty-review-panel";
import { adminStats, facultyReviewData } from "@/lib/mock-data";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { CalendarCheck, TrendingUp, Users } from "lucide-react";

export default function AdminDashboardPage() {
  const { data: session, status } = useSession();

  // Layer 1: Handle post-login notification for Staff
  useEffect(() => {
    if (status === "authenticated" && session?.user) {
      toast.success("Institute Portal Access Granted", {
        description: `Logged in as ${session.user.role}`,
        id: "admin-welcome",
      });
    }
  }, [status, session]);

  const recentShortlisted = facultyReviewData.filter(
    (r) => r.status === "Shortlisted",
  );
  const upcomingInterviews = facultyReviewData.filter(
    (r) => r.interviewDate !== null,
  );

  return (
    <div className="p-6 lg:p-8 flex flex-col gap-8">
      {/* Page Title */}
      <div>
        <h1 className="font-serif text-2xl font-bold text-foreground">
          Recruitment Overview
        </h1>
        <p className="text-sm text-muted-foreground mt-1">
          Manage faculty applications and track recruitment progress across all
          departments.
        </p>
      </div>

      <AdminStats stats={adminStats} />

      <div className="grid gap-6 lg:grid-cols-2">
        <Card className="border border-border">
          <CardHeader className="pb-3">
            <div className="flex items-center justify-between">
              <CardTitle className="text-sm font-semibold text-foreground flex items-center gap-2">
                <Users className="h-4 w-4 text-primary" />
                Recently Shortlisted
              </CardTitle>
              <Badge variant="secondary" className="text-xs">
                {recentShortlisted.length}
              </Badge>
            </div>
          </CardHeader>
          <CardContent className="flex flex-col gap-3">
            {recentShortlisted.map((item) => (
              <div
                key={item.id}
                className="flex items-center justify-between rounded-lg border border-border p-3"
              >
                <div className="flex items-center gap-3">
                  <div className="flex h-9 w-9 items-center justify-center rounded-full bg-emerald-50 text-emerald-700 text-xs font-bold">
                    {item.candidateName
                      .split(" ")
                      .slice(1)
                      .map((n) => n[0])
                      .join("")}
                  </div>
                  <div>
                    <p className="text-sm font-medium text-foreground">
                      {item.candidateName}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {item.department}
                    </p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-sm font-bold text-emerald-600">
                    {item.reviewScore}/100
                  </p>
                  <p className="text-[10px] text-muted-foreground">
                    {item.position}
                  </p>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        <Card className="border border-border">
          <CardHeader className="pb-3">
            <div className="flex items-center justify-between">
              <CardTitle className="text-sm font-semibold text-foreground flex items-center gap-2">
                <CalendarCheck className="h-4 w-4 text-primary" />
                Upcoming Interviews
              </CardTitle>
              <Badge variant="secondary" className="text-xs">
                {upcomingInterviews.length}
              </Badge>
            </div>
          </CardHeader>
          <CardContent className="flex flex-col gap-3">
            {upcomingInterviews.map((item) => (
              <div
                key={item.id}
                className="flex items-center justify-between rounded-lg border border-border p-3"
              >
                <div className="flex items-center gap-3">
                  <div className="flex h-9 w-9 items-center justify-center rounded-full bg-blue-50 text-blue-700 text-xs font-bold">
                    {item.candidateName
                      .split(" ")
                      .slice(1)
                      .map((n) => n[0])
                      .join("")}
                  </div>
                  <div>
                    <p className="text-sm font-medium text-foreground">
                      {item.candidateName}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {item.position}
                    </p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-xs font-semibold text-foreground">
                    {item.interviewDate
                      ? new Date(item.interviewDate).toLocaleDateString(
                          "en-IN",
                          {
                            day: "numeric",
                            month: "short",
                          },
                        )
                      : "TBD"}
                  </p>
                  <p className="text-[10px] text-muted-foreground">
                    {item.department}
                  </p>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>

      <div>
        <div className="flex items-center gap-2 mb-4">
          <TrendingUp className="h-5 w-5 text-primary" />
          <h2 className="font-serif text-xl font-bold text-foreground">
            Detailed Review
          </h2>
        </div>
        <FacultyReviewPanel reviews={facultyReviewData} />
      </div>
    </div>
  );
}
