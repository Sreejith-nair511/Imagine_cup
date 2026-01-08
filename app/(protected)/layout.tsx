"use client"

import * as React from "react"
import { useRouter, usePathname } from "next/navigation"
import { Suspense } from "react"
import {
  Shield,
  LayoutDashboard,
  AlertTriangle,
  Users,
  MessageSquare,
  FileText,
  Settings,
  Bell,
  Search,
  ChevronRight,
  LogOut,
  Moon,
  Sun,
  Menu,
  ShieldCheck,
  GitFork,
} from "lucide-react"
import { useAuth } from "@/components/auth-provider"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { useTheme } from "next-themes"
import { cn } from "@/lib/utils"

const navigation = [
  { name: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
  { name: "Incidents", href: "/incidents", icon: AlertTriangle },
  { name: "Risk Profiles", href: "/risk-profiles", icon: Users },
  { name: "AI Explanations", href: "/ai-explanations", icon: MessageSquare },
  { name: "Zero Trust", href: "/zero-trust", icon: ShieldCheck },
  { name: "Kill Chain", href: "/kill-chain", icon: GitFork },
  { name: "Reports", href: "/reports", icon: FileText },
  { name: "Settings", href: "/settings", icon: Settings },
]

export default function ProtectedLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const router = useRouter()
  const pathname = usePathname()
  const { user, setUser, isLoading } = useAuth()
  const { theme, setTheme } = useTheme()
  const [sidebarOpen, setSidebarOpen] = React.useState(true)

  // Provide a default demo user if none exists
  React.useEffect(() => {
    if (!isLoading && !user) {
      // Set a default demo user
      const defaultUser = {
        id: "demo-user",
        name: "Demo User",
        email: "demo@sentinelai.com",
        role: "analyst" as const
      };
      setUser(defaultUser);
    }
  }, [user, isLoading, setUser])

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="flex items-center gap-2">
          <Shield className="w-6 h-6 text-primary animate-pulse" />
          <span className="text-muted-foreground">Loading...</span>
        </div>
      </div>
    )
  }

  // If user is still null after loading, provide default user
  const displayUser = user || {
    id: "demo-user",
    name: "Demo User",
    email: "demo@sentinelai.com",
    role: "analyst" as const
  }

  function handleLogout() {
    // Set a fresh demo user instead of logging out completely
    setUser({
      id: "demo-user",
      name: "Demo User",
      email: "demo@sentinelai.com",
      role: "analyst"
    });
  }

  const initials = displayUser.name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .toUpperCase()

  return (
    <div className="min-h-screen bg-background">
      {/* Sidebar */}
      <aside
        className={cn(
          "fixed left-0 top-0 z-40 h-screen border-r border-sidebar-border bg-gradient-to-b from-sidebar to-sidebar/90 transition-all duration-300 shadow-lg backdrop-blur-sm",
          sidebarOpen ? "w-64" : "w-0 -translate-x-full",
        )}
      >
        <div className="flex h-full flex-col">
          {/* Logo */}
          <div className="flex h-16 items-center gap-3 border-b border-sidebar-border px-6 bg-sidebar/50">
            <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-gradient-to-br from-sidebar-primary to-sidebar-primary/80 shadow-md">
              <Shield className="w-5 h-5 text-sidebar-primary-foreground" />
            </div>
            <div className="flex flex-col">
              <span className="font-bold text-sidebar-foreground tracking-tight">SentinelAI</span>
              <span className="text-xs text-sidebar-foreground/70 font-medium">Security Platform</span>
            </div>
          </div>

          {/* Navigation */}
          <nav className="flex-1 space-y-1 p-4">
            {navigation.map((item) => {
              const isActive = pathname === item.href
              return (
                <Button
                  key={item.name}
                  variant="ghost"
                  className={cn(
                    "w-full justify-start gap-3 transition-all duration-200 rounded-lg",
                    isActive
                      ? "bg-gradient-to-r from-sidebar-primary to-sidebar-primary/30 text-sidebar-primary-foreground shadow-sm border border-sidebar-primary/20"
                      : "text-sidebar-foreground/80 hover:bg-sidebar-accent hover:text-sidebar-accent-foreground hover:shadow-sm",
                  )}
                  onClick={() => router.push(item.href)}
                >
                  <item.icon className="w-4 h-4" />
                  {item.name}
                </Button>
              )
            })}
          </nav>

          {/* User Profile */}
          <div className="border-t border-sidebar-border p-4 bg-sidebar/30">
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button
                  variant="ghost"
                  className="w-full justify-start gap-3 h-auto py-2 text-sidebar-foreground hover:bg-sidebar-accent rounded-lg shadow-sm transition-all duration-200"
                >
                  <Avatar className="w-9 h-9 ring-2 ring-sidebar-primary/20">
                    <AvatarFallback className="bg-gradient-to-br from-sidebar-primary to-sidebar-primary/80 text-sidebar-primary-foreground text-sm font-medium">
                      {initials}
                    </AvatarFallback>
                  </Avatar>
                  <div className="flex flex-col items-start flex-1 min-w-0">
                    <span className="text-sm font-semibold truncate">{displayUser.name}</span>
                    <span className="text-xs text-sidebar-foreground/70 capitalize font-medium">{displayUser.role}</span>
                  </div>
                  <ChevronRight className="w-4 h-4 text-sidebar-foreground/60" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-56 bg-sidebar border-sidebar-border shadow-xl">
                <DropdownMenuLabel className="text-sidebar-foreground font-semibold">My Account</DropdownMenuLabel>
                <DropdownMenuSeparator className="bg-sidebar-border my-1" />
                <DropdownMenuItem className="cursor-pointer focus:bg-sidebar-accent focus:text-sidebar-accent-foreground" onClick={() => router.push("/settings")}>
                  <Settings className="w-4 h-4 mr-2" />
                  Settings
                </DropdownMenuItem>
                <DropdownMenuSeparator className="bg-sidebar-border my-1" />
                <DropdownMenuItem className="cursor-pointer text-destructive focus:bg-destructive/10 focus:text-destructive" onClick={handleLogout}>
                  <LogOut className="w-4 h-4 mr-2" />
                  Log Out
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <div className={cn("transition-all duration-300", sidebarOpen ? "ml-64" : "ml-0")}>
        {/* Top Bar */}
        <header className="sticky top-0 z-30 flex h-16 items-center gap-4 border-b border-border bg-gradient-to-r from-card to-card/90 px-6 shadow-sm backdrop-blur-sm">
          <Button variant="ghost" size="icon" onClick={() => setSidebarOpen(!sidebarOpen)}>
            <Menu className="w-5 h-5" />
          </Button>

          {/* Search */}
          <div className="flex-1 max-w-2xl">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground/70" />
              <Input 
                placeholder="Search threats, users, or incidents..." 
                className="pl-9 bg-background/50 border-border/50 shadow-sm h-9" 
              />
            </div>
          </div>

          {/* Actions */}
          <div className="flex items-center gap-2">
            <Button variant="ghost" size="icon" className="relative">
              <Bell className="w-5 h-5" />
              <span className="absolute -top-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-destructive text-xs text-destructive-foreground">
                3
              </span>
            </Button>
            <Button variant="ghost" size="icon" onClick={() => setTheme(theme === "dark" ? "light" : "dark")}>
              {theme === "dark" ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
            </Button>
          </div>
        </header>

        {/* Page Content */}
        <main className="p-6">
          <Suspense fallback={<div>Loading...</div>}>{children}</Suspense>
        </main>
      </div>
    </div>
  )
}
