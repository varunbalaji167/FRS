"use client";

import { Bell, Menu, Shield, LogOut, User } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useSession, signOut } from "next-auth/react";
import { cn } from "@/lib/utils";

interface AdminHeaderProps {
  onMobileMenuToggle: () => void;
}

export function AdminHeader({ onMobileMenuToggle }: AdminHeaderProps) {
  const { data: session } = useSession();
  const user = session?.user;

  // Logic: Use name if available, otherwise split email, otherwise "Staff"
  const displayUserName = user?.name || user?.email?.split("@")[0] || "Staff";

  return (
    <header className="sticky top-0 z-40 w-full border-b border-border bg-card/95 backdrop-blur supports-[backdrop-filter]:bg-card/80">
      <div className="mx-auto flex h-16 items-center justify-between px-4 lg:px-8">
        {/* Left Side: Toggle & Title (Logo Section style) */}
        <div className="flex items-center gap-3">
          <Button
            variant="ghost"
            size="icon"
            className="lg:hidden h-9 w-9"
            onClick={onMobileMenuToggle}
          >
            <Menu className="h-5 w-5" />
          </Button>

          <div className="hidden sm:flex flex-col">
            <span className="text-sm font-bold leading-tight text-foreground tracking-tight">
              Institute Admin Portal
            </span>
            <span className="text-[11px] leading-tight text-muted-foreground">
              Faculty Recruitment Management
            </span>
          </div>
        </div>

        {/* Right Side Actions (Desktop & Mobile Sync) */}
        <div className="flex items-center gap-2">
          {/* Notification Bell */}
          <Button variant="ghost" size="icon" className="relative h-9 w-9">
            <Bell className="h-5 w-5 text-muted-foreground" />
            <span className="absolute top-2 right-2 h-2 w-2 rounded-full bg-destructive" />
          </Button>

          {/* User Info Group (Exact match to SiteHeader) */}
          <div className="flex items-center gap-3 ml-2 pl-3 border-l border-border">
            {/* Avatar / Icon Logic */}
            <div
              className={cn(
                "flex h-8 w-8 items-center justify-center rounded-full shadow-sm overflow-hidden shrink-0",
                !user?.image &&
                  (user?.role !== "APPLICANT"
                    ? "bg-primary text-primary-foreground"
                    : "bg-accent text-accent-foreground"),
              )}
            >
              {user?.image ? (
                <img
                  src={user.image}
                  alt={displayUserName}
                  className="h-full w-full object-cover"
                  referrerPolicy="no-referrer"
                />
              ) : (
                <>
                  {user?.role !== "APPLICANT" ? (
                    <Shield className="h-4 w-4" />
                  ) : (
                    <User className="h-4 w-4" />
                  )}
                </>
              )}
            </div>

            {/* Name & Role Logic */}
            <div className="hidden sm:block">
              <p className="text-xs font-semibold text-foreground leading-tight truncate max-w-[120px]">
                {displayUserName}
              </p>
              <p className="text-[10px] text-muted-foreground leading-tight uppercase tracking-wider">
                {user?.role || "Staff"}
              </p>
            </div>
          </div>

          {/* Sign Out */}
          <Button
            variant="ghost"
            size="icon"
            className="text-muted-foreground hover:text-foreground h-9 w-9"
            onClick={() => signOut({ callbackUrl: "/login" })}
          >
            <LogOut className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </header>
  );
}
