"use client";

import { useEffect } from "react";
import { useSession } from "next-auth/react";
import { toast } from "sonner";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { DashboardStats } from "@/components/dashboard/dashboard-stats";
import { ApplicationsTable } from "@/components/dashboard/applications-table";
import { applications } from "@/lib/mock-data";
import { LayoutDashboard } from "lucide-react";

export default function DashboardPage() {
  const { data: session, status } = useSession();

  useEffect(() => {
    if (status === "authenticated" && session?.user) {
      toast.success(`Welcome back, ${session.user.email?.split("@")[0]}!`, {
        id: "welcome-toast",
      });
    }
  }, [status, session]);

  return (
    <div className="flex min-h-screen flex-col">
      <SiteHeader />
      <main className="flex-1">
        <div className="bg-primary">
          <div className="mx-auto max-w-7xl px-4 py-12 lg:px-8">
            <div className="flex items-center gap-3 mb-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary-foreground/10">
                <LayoutDashboard className="h-5 w-5 text-primary-foreground" />
              </div>
              <h1 className="font-serif text-3xl font-bold text-primary-foreground">
                Recruitment Dashboard
              </h1>
            </div>
            <p className="text-primary-foreground/70 max-w-2xl">
              Track all faculty applications, monitor their status, and manage
              the recruitment pipeline.
            </p>
          </div>
        </div>

        <div className="mx-auto max-w-7xl px-4 py-8 lg:px-8 space-y-6">
          <DashboardStats applications={applications} />
          <ApplicationsTable applications={applications} />
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
