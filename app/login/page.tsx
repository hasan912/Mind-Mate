"use client"

import type React from "react"

import { useState } from "react"
import { signInWithEmailAndPassword } from "firebase/auth"
import { auth } from "@/lib/firebase"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

export default function LoginPage() {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [error, setError] = useState("")
  const [loading, setLoading] = useState(false)
  const router = useRouter()

  async function handleLogin(e: React.FormEvent) {
    e.preventDefault()
    setError("")
    setLoading(true)

    try {
      await signInWithEmailAndPassword(auth, email, password)
      router.push("/dashboard")
    } catch (err: any) {
      setError(err.message || "Login failed")
    } finally {
      setLoading(false)
    }
  }
  return (
    <div className="flex items-center justify-center min-h-screen bg-linear-to-br from-[#A7C7E7] via-[#F5F7F8] to-[#9DB2BF] p-4">
      <Card className="w-full max-w-md border-[#E2E8F0] shadow-2xl bg-white/95 backdrop-blur">
        <CardHeader className="text-center pt-8 pb-4">
                  <div className="mb-4 inline-block">
                    <div className="text-6xl animate-bounce">🧠</div>
                  </div>
                  <CardTitle className="text-4xl font-bold bg-linear-to-r from-[#A7C7E7] via-[#aec6d8] to-[#a4cff0] bg-clip-text text-transparent mb-2">
                    MindMate
                  </CardTitle>
                  <CardDescription className="text-gray-600 text-base">Personal Mental Health Journal ✨</CardDescription>
                </CardHeader>
        <CardContent>
          <form onSubmit={handleLogin} className="space-y-5">
            <div className="space-y-2">
              <label className="block text-sm font-medium text-[#2C2C2C]">
                Email Address
              </label>
              <Input
                type="email"
                placeholder="your@email.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="h-11 border-[#E2E8F0] focus:border-[#A7C7E7] focus:ring-[#A7C7E7]"
              />
            </div>
            <div className="space-y-2">
              <label className="block text-sm font-medium text-[#2C2C2C]">
                Password
              </label>
              <Input
                type="password"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className="h-11 border-[#E2E8F0] focus:border-[#A7C7E7] focus:ring-[#A7C7E7]"
              />
            </div>
            {error && (
              <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-xl text-sm">
                {error}
              </div>
            )}
            <Button 
              type="submit" 
              className="w-full h-11 bg-[#9DB2BF] hover:bg-[#7A96A3] text-white font-medium shadow-md hover:shadow-lg transition-all" 
              disabled={loading}
            >
              {loading ? (
                <span className="flex items-center gap-2">
                  <span className="animate-spin">⏳</span>
                  Logging in...
                </span>
              ) : (
                "Log In"
              )}
            </Button>
          </form>
          <div className="mt-6 text-center">
            <p className="text-sm text-[#6B7280]">
              Don't have an account?{" "}
              <Link 
                href="/signup" 
                className="text-[#9DB2BF] font-semibold hover:text-[#7A96A3] hover:underline transition-colors"
              >
                Sign Up
              </Link>
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
