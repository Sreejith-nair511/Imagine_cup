"use client"

import * as React from "react"
import type { User } from "@/lib/auth"

interface AuthContextType {
  user: User | null
  setUser: (user: User | null) => void
  isLoading: boolean
}

const AuthContext = React.createContext<AuthContextType | undefined>(undefined)

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = React.useState<User | null>(null)
  const [isLoading, setIsLoading] = React.useState(true)

  React.useEffect(() => {
    // Check if we're in the browser before accessing localStorage
    if (typeof window !== "undefined") {
      // Load user from localStorage on mount
      const userJson = localStorage.getItem("sentinelai_user")
      if (userJson) {
        try {
          setUser(JSON.parse(userJson))
        } catch {
          // Invalid JSON, ignore
        }
      } else {
        // Set a default demo user if no user is stored
        const defaultUser: User = {
          id: "demo-user",
          name: "Demo User",
          email: "demo@sentinelai.com",
          role: "analyst"
        }
        setUser(defaultUser)
        localStorage.setItem("sentinelai_user", JSON.stringify(defaultUser))
      }
    }
    setIsLoading(false)
  }, [])

  React.useEffect(() => {
    // Check if we're in the browser before accessing localStorage
    if (typeof window !== "undefined") {
      // Save user to localStorage whenever it changes
      if (user) {
        localStorage.setItem("sentinelai_user", JSON.stringify(user))
      } else {
        localStorage.removeItem("sentinelai_user")
      }
    }
  }, [user])

  return <AuthContext.Provider value={{ user, setUser, isLoading }}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const context = React.useContext(AuthContext)
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider")
  }
  return context
}