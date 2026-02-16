"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import {
  GraduationCap,
  LayoutDashboard,
  Users,
  FileText,
  CalendarCheck,
  Settings,
  LogOut,
  ChevronLeft,
  ChevronRight,
  Shield,
  Briefcase,
} from "lucide-react"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { useState } from "react"
import { useSession, signOut } from "next-auth/react" // Auth.js Hooks


export function AdminSidebar() {
  const pathname = usePathname()
  const { data: session } = useSession() // Layer 1: Accessing the real session
  const [collapsed, setCollapsed] = useState(false)

  const user = session?.user
const sidebarLinks = [
  { href: "/admin", label: "Overview", icon: LayoutDashboard },
  ...(user?.role === "ADMIN" ? [{ href: "/admin/users", label: "User Management", icon: Users }] : []),
  { href: "/admin/jobs", label: "Job Openings", icon: Briefcase }, // Added
  { href: "/admin/review", label: "Faculty Review", icon: GraduationCap },
  { href: "/admin/applications", label: "Applications", icon: FileText },
  { href: "/admin/settings", label: "Settings", icon: Settings },
];
  return (
    <aside
      className={cn(
        "hidden lg:flex flex-col border-r border-sidebar-border bg-sidebar text-sidebar-foreground transition-all duration-300",
        collapsed ? "w-[72px]" : "w-64",
      )}
    >
      {/* Top: Brand */}
      <div className="flex h-16 items-center justify-between border-b border-sidebar-border px-4">
        <Link href="/admin" className="flex items-center gap-3 overflow-hidden">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-sidebar-accent">
            <GraduationCap className="h-5 w-5 text-sidebar-foreground" />
          </div>
          {!collapsed && (
            <div className="flex flex-col min-w-0">
              <span className="text-sm font-bold leading-tight truncate">IIT Indore</span>
              <span className="text-[10px] leading-tight text-sidebar-foreground/60">Admin Portal</span>
            </div>
          )}
        </Link>
        <button
          type="button"
          onClick={() => setCollapsed(!collapsed)}
          className="text-sidebar-foreground/60 hover:text-sidebar-foreground transition-colors"
          aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
        >
          {collapsed ? <ChevronRight className="h-4 w-4" /> : <ChevronLeft className="h-4 w-4" />}
        </button>
      </div>

      {/* Nav Links */}
      <nav className="flex-1 p-3 flex flex-col gap-1">
        {sidebarLinks.map((link) => {
          const isActive = pathname === link.href
          return (
            <Link
              key={link.href}
              href={link.href}
              className={cn(
                "flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors",
                isActive
                  ? "bg-sidebar-accent text-sidebar-accent-foreground"
                  : "text-sidebar-foreground/70 hover:bg-sidebar-accent/50 hover:text-sidebar-foreground",
                collapsed && "justify-center px-0",
              )}
              title={collapsed ? link.label : undefined}
            >
              <link.icon className="h-5 w-5 shrink-0" />
              {!collapsed && <span>{link.label}</span>}
            </Link>
          )
        })}
      </nav>

      {/* Bottom: User Info & Sign Out */}
      <div className="border-t border-sidebar-border p-3">
        {!collapsed && user && (
          <div className="mb-3 flex items-center gap-3 rounded-lg bg-sidebar-accent/30 px-3 py-2.5">
            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-sidebar-accent">
              <Shield className="h-4 w-4 text-sidebar-foreground" />
            </div>
            <div className="min-w-0">
              {/* Displaying email prefix until Profile Model is implemented */}
              <p className="text-xs font-semibold truncate">
                {user.email?.split("@")[0] || "Staff Member"}
              </p>
              <p className="text-[10px] text-sidebar-foreground/60 truncate uppercase tracking-wider">
                {user.role}
              </p>
            </div>
          </div>
        )}
        <Button
          variant="ghost"
          onClick={() => signOut({ callbackUrl: "/login" })} // Layer 2: Secure Bridge to Logout
          className={cn(
            "w-full text-sidebar-foreground/70 hover:text-sidebar-foreground hover:bg-sidebar-accent/50",
            collapsed ? "justify-center px-0" : "justify-start",
          )}
        >
          <LogOut className="h-4 w-4 shrink-0" />
          {!collapsed && <span className="ml-2 text-sm">Sign Out</span>}
        </Button>
      </div>
    </aside>
  )
}