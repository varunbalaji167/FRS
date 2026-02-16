"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  GraduationCap,
  Menu,
  X,
  LogIn,
  User,
  Shield,
  LogOut,
  Bell,
} from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { useSession, signOut } from "next-auth/react";

const publicLinks = [
  { href: "/", label: "Home" },
  { href: "/jobs", label: "Openings" },
  { href: "/apply", label: "Apply" },
  { href: "/settings", label: "Settings" },
];

export function SiteHeader() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  const { data: session, status } = useSession();
  const user = session?.user;
  const isAuthenticated = status === "authenticated";
  const isLoading = status === "loading";
  // Logic for fallback name: Use name if exists, otherwise split email
  const displayUserName = user?.name || user?.email?.split("@")[0] || "User";

  if (isLoading) {
    return (
      <header className="sticky top-0 z-50 w-full border-b border-border/60 bg-card/95 backdrop-blur h-16">
        <div className="mx-auto flex h-full max-w-7xl items-center justify-between px-4 lg:px-8">
          <div className="h-8 w-32 bg-muted animate-pulse rounded" />
          <div className="h-8 w-8 bg-muted animate-pulse rounded-full" />
        </div>
      </header>
    );
  }

  const navLinks = [
    ...publicLinks,
    ...(isAuthenticated && user?.role === "APPLICANT"
      ? [{ href: "/dashboard", label: "My Dashboard" }]
      : []),
    ...(isAuthenticated && (user?.role === "HOD" || user?.role === "ADMIN")
      ? [{ href: "/admin", label: "Admin Portal" }]
      : []),
  ];

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/60 bg-card/95 backdrop-blur supports-[backdrop-filter]:bg-card/80">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 lg:px-8">
        {/* Logo Section */}
        <div className="flex items-center gap-3">
          <Button
            variant="ghost"
            size="icon"
            className="md:hidden"
            onClick={() => setMobileOpen(!mobileOpen)}
          >
            {mobileOpen ? (
              <X className="h-5 w-5" />
            ) : (
              <Menu className="h-5 w-5" />
            )}
          </Button>
          <Link href="/" className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary">
              <GraduationCap className="h-5 w-5 text-primary-foreground" />
            </div>
            <div className="hidden sm:flex flex-col">
              <span className="text-sm font-bold leading-tight text-foreground tracking-tight">
                IIT Indore
              </span>
              <span className="text-[11px] leading-tight text-muted-foreground">
                Faculty Recruitment
              </span>
            </div>
          </Link>
        </div>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-1">
          <nav className="flex items-center gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "px-4 py-2 text-sm font-medium rounded-md transition-colors",
                  pathname === link.href
                    ? "bg-primary text-primary-foreground"
                    : "text-muted-foreground hover:text-foreground hover:bg-accent",
                )}
              >
                {link.label}
              </Link>
            ))}
          </nav>
        </div>

        {/* Right Side Actions (Desktop & Mobile Sync) */}
        <div className="flex items-center gap-2">
          {isAuthenticated && user ? (
            <>
              {/* Notification Bell (Admin Style) */}
              <Button variant="ghost" size="icon" className="relative h-9 w-9">
                <Bell className="h-5 w-5 text-muted-foreground" />
                <span className="absolute top-2 right-2 h-2 w-2 rounded-full bg-destructive" />
              </Button>
              {/* User Info Group */}
              <div className="flex items-center gap-3 ml-2 pl-3 border-l border-border">
                {/* Avatar / Icon Logic */}
                <div
                  className={cn(
                    "flex h-8 w-8 items-center justify-center rounded-full shadow-sm overflow-hidden shrink-0",
                    !user.image &&
                      (user.role !== "APPLICANT"
                        ? "bg-primary text-primary-foreground"
                        : "bg-accent text-accent-foreground"),
                  )}
                >
                  {user.image ? (
                    <img
                      src={user.image}
                      alt={displayUserName}
                      className="h-full w-full object-cover"
                      referrerPolicy="no-referrer"
                    />
                  ) : (
                    <>
                      {user.role !== "APPLICANT" ? (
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
                    {user.role}
                  </p>
                </div>
              </div>

              {/* Sign Out (Admin Style) */}
              <Button
                variant="ghost"
                size="icon"
                className="text-muted-foreground hover:text-foreground h-9 w-9"
                onClick={() => signOut({ callbackUrl: "/" })}
              >
                <LogOut className="h-4 w-4" />
              </Button>
            </>
          ) : (
            <Button asChild size="sm" className="h-9 px-4">
              <Link href="/login">
                <LogIn className="h-4 w-4 mr-2" />
                Sign In
              </Link>
            </Button>
          )}
        </div>
      </div>

      {/* MOBILE MENU (Links Only - Clean Style) */}
      {mobileOpen && (
        <div className="md:hidden border-t border-border bg-card px-4 py-3 space-y-1">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              className={cn(
                "block px-4 py-2.5 text-sm font-medium rounded-md transition-colors",
                pathname === link.href
                  ? "bg-primary/10 text-primary"
                  : "text-muted-foreground hover:bg-accent hover:text-foreground",
              )}
            >
              {link.label}
            </Link>
          ))}
        </div>
      )}
    </header>
  );
}
