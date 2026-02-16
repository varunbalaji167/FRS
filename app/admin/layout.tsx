"use client";

import React, { useState } from "react";
import { useRouter, usePathname } from "next/navigation";
import { useSession } from "next-auth/react";
import { AdminSidebar } from "@/components/admin/admin-sidebar";
import { AdminHeader } from "@/components/admin/admin-header";
import { AdminMobileNav } from "@/components/admin/admin-mobile-nav";
import {
  Shield,
  Loader2,
  LayoutDashboard,
  Users,
  Briefcase,
  GraduationCap,
  FileText,
  Settings,
} from "lucide-react";
import { Button } from "@/components/ui/button";

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { data: session, status } = useSession();
  const router = useRouter();
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const user = session?.user;
  const isLoading = status === "loading";
  const isAuthorized = user?.role === "ADMIN" || user?.role === "HOD";

  const navLinks = [
    { href: "/admin", label: "Overview", icon: LayoutDashboard },
    ...(user?.role === "ADMIN"
      ? [{ href: "/admin/users", label: "User Management", icon: Users }]
      : []),
    { href: "/admin/jobs", label: "Job Openings", icon: Briefcase },
    { href: "/admin/review", label: "Faculty Review", icon: GraduationCap },
    { href: "/admin/applications", label: "Applications", icon: FileText },
    { href: "/admin/settings", label: "Settings", icon: Settings },
  ];

  if (isLoading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-background">
        <div className="flex flex-col items-center gap-4">
          <Loader2 className="h-8 w-8 animate-spin text-primary" />
          <p className="text-sm text-muted-foreground">
            Verifying institute credentials...
          </p>
        </div>
      </div>
    );
  }

  if (!session || !isAuthorized) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-background p-4">
        <div className="text-center max-w-sm mx-auto">
          <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-destructive/10">
            <Shield className="h-7 w-7 text-destructive" />
          </div>
          <h2 className="text-xl font-bold">Access Restricted</h2>
          <p className="mt-2 text-sm text-muted-foreground">
            Authorized personnel only.
          </p>
          <div className="mt-6 flex flex-col gap-2">
            <Button onClick={() => router.push("/login")}>Sign In</Button>
            <Button variant="ghost" onClick={() => router.push("/")}>
              Home
            </Button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen bg-background">
      <AdminSidebar />

      <AdminMobileNav
        isOpen={mobileMenuOpen}
        onClose={() => setMobileMenuOpen(false)}
        links={navLinks}
        pathname={pathname}
      />

      <div className="flex flex-1 flex-col min-w-0">
        <AdminHeader onMobileMenuToggle={() => setMobileMenuOpen(true)} />
        <main className="flex-1 overflow-y-auto bg-slate-50/40">
          {children}
        </main>
      </div>
    </div>
  );
}
