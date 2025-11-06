"use client"

import type React from "react"

import { useState } from "react"
import { createUserWithEmailAndPassword } from "firebase/auth"
import { auth } from "@/lib/firebase"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

export default function SignupPage() {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [confirmPassword, setConfirmPassword] = useState("")
  const [error, setError] = useState("")
  const [loading, setLoading] = useState(false)
  const router = useRouter()

  async function handleSignup(e: React.FormEvent) {
    e.preventDefault()
    setError("")

    if (password !== confirmPassword) {
      setError("Passwords do not match")
      return
    }

    setLoading(true)

    try {
      await createUserWithEmailAndPassword(auth, email, password)
      router.push("/dashboard")
    } catch (err: any) {
      setError(err.message || "Signup failed")
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="flex items-center justify-center min-h-screen bg-linear-to-br from-[#A7C7E7] via-[#F5F7F8] to-[#9DB2BF] p-4 relative overflow-hidden">

      <Card className="relative z-10 w-full max-w-md border-0 shadow-2xl shadow-purple-300/50 bg-white/95 backdrop-blur-lg rounded-3xl overflow-hidden">
        <CardHeader className="text-center pt-8 pb-4">
          <div className="mb-4 inline-block">
            <div className="text-6xl animate-bounce">🧠</div>
          </div>
          <CardTitle className="text-4xl font-bold bg-linear-to-r from-[#A7C7E7] via-[#aec6d8] to-[#a4cff0] bg-clip-text text-transparent mb-2">
            MindMate
          </CardTitle>
          <CardDescription className="text-gray-600 text-base">Create Your Account & Start Your Journey ✨</CardDescription>
        </CardHeader>
        <CardContent className="px-8 pb-8">
          <form onSubmit={handleSignup} className="space-y-5">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Email Address</label>
              <Input
                type="email"
                placeholder="your@email.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="h-12 px-4 rounded-xl border-2 border-gray-200 focus:border-purple-400 focus:ring-2 focus:ring-purple-200 transition-all"
              />
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Password</label>
              <Input
                type="password"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className="h-12 px-4 rounded-xl border-2 border-gray-200 focus:border-purple-400 focus:ring-2 focus:ring-purple-200 transition-all"
              />
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Confirm Password</label>
              <Input
                type="password"
                placeholder="••••••••"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                required
                className="h-12 px-4 rounded-xl border-2 border-gray-200 focus:border-purple-400 focus:ring-2 focus:ring-purple-200 transition-all"
              />
            </div>
            {error && (
              <div className="p-4 bg-red-50 border-2 border-red-200 rounded-xl">
                <p className="text-red-600 text-sm font-medium">{error}</p>
              </div>
            )}
            <Button 
              type="submit" 
              className="w-full h-14 bg-[#9DB2BF] hover:bg-[#7A96A3] text-white font-bold text-lg rounded-xl shadow-lg shadow-[#9DB2BF]-300/50 hover:shadow-[#9DB2BF]-400/70 hover:scale-[1.02] transition-all duration-300 border-0" 
              disabled={loading}
            >
              {loading ? (
                <span className="flex items-center gap-2">
                  <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                  Creating Account...
                </span>
              ) : (
                "Sign Up 🚀"
              )}
            </Button>
          </form>
          <p className="text-center text-sm text-gray-600 mt-6">
            Already have an account?{" "}
            <Link href="/login" className="text-[#9DB2BF] font-semibold hover:text-[#7A96A3] hover:underline transition-colors">
              Log In
            </Link>
          </p>
        </CardContent>
      </Card>
    </div>
  )
}
