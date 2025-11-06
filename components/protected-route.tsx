"use client"

import type { ReactNode } from "react"
import { useAuth } from "@/components/auth-context"
import { redirect } from "next/navigation"

export function ProtectedRoute({ children }: { children: ReactNode }) {
  const { user, loading } = useAuth()

  if (loading) {
    return <div className="flex items-center justify-center min-h-screen">Loading...</div>
  }

  if (!user) {
    redirect("/login")
  }

  return <>{children}</>
}
