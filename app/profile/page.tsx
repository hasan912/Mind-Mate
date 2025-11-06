"use client"

import type React from "react"

import { useAuth } from "@/components/auth-context"
import { signOut, updateEmail, updatePassword } from "firebase/auth"
import { auth } from "@/lib/firebase"
import { useRouter } from "next/navigation"
import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import Navigation from "@/components/navigation"
import { ProtectedRoute } from "@/components/protected-route"

export default function ProfilePage() {
  return (
    <ProtectedRoute>
      <ProfileContent />
    </ProtectedRoute>
  )
}

function ProfileContent() {
  const { user } = useAuth()
  const router = useRouter()
  const [isEditingEmail, setIsEditingEmail] = useState(false)
  const [isEditingPassword, setIsEditingPassword] = useState(false)
  const [newEmail, setNewEmail] = useState(user?.email || "")
  const [currentPassword, setCurrentPassword] = useState("")
  const [newPassword, setNewPassword] = useState("")
  const [confirmPassword, setConfirmPassword] = useState("")
  const [message, setMessage] = useState("")
  const [error, setError] = useState("")
  const [isLoading, setIsLoading] = useState(false)

  async function handleLogout() {
    try {
      await signOut(auth)
      router.push("/login")
    } catch (err) {
      setError("Failed to logout")
    }
  }

  async function handleEmailUpdate(e: React.FormEvent) {
    e.preventDefault()
    setError("")
    setMessage("")
    setIsLoading(true)

    try {
      if (user && newEmail !== user.email) {
        await updateEmail(user, newEmail)
        setMessage("Email updated successfully")
        setIsEditingEmail(false)
      }
    } catch (err: any) {
      setError(err.message || "Failed to update email")
    } finally {
      setIsLoading(false)
    }
  }

  async function handlePasswordUpdate(e: React.FormEvent) {
    e.preventDefault()
    setError("")
    setMessage("")

    if (newPassword !== confirmPassword) {
      setError("Passwords do not match")
      return
    }

    if (newPassword.length < 6) {
      setError("Password must be at least 6 characters")
      return
    }

    setIsLoading(true)

    try {
      if (user) {
        await updatePassword(user, newPassword)
        setMessage("Password updated successfully")
        setIsEditingPassword(false)
        setNewPassword("")
        setConfirmPassword("")
        setCurrentPassword("")
      }
    } catch (err: any) {
      setError(err.message || "Failed to update password")
    } finally {
      setIsLoading(false)
    }
  }
if (isLoading) {
    return (
        <div className="flex flex-col items-center justify-center min-h-screen bg-linear-to-br from-blue-50 via-purple-50 to-pink-50">
        <div className="relative">
          <div className="absolute inset-0 bg-linear-to-r from-blue-400 to-purple-400 rounded-full blur-2xl opacity-30 animate-pulse"></div>
          <div className="relative text-6xl animate-bounce">🧠</div>
        </div>
        <p className="mt-6 text-gray-600 font-medium">Loading Profile...</p>
      </div>
    
    )
  }
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50">
      <Navigation />
      <main className="max-w-2xl mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-5xl font-bold bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent mb-2">
            Profile
          </h1>
          <p className="text-gray-600">Manage your account settings and preferences</p>
        </div>

        {/* Account Information */}
        <Card className="border-0 shadow-xl hover:shadow-2xl hover:shadow-purple-200/50 transition-all duration-300 mb-6 bg-white/80 backdrop-blur-sm rounded-2xl overflow-hidden">
          <div className="h-2 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500"></div>
          <CardHeader className="bg-gradient-to-r from-blue-50 via-purple-50 to-pink-50">
            <CardTitle className="text-2xl font-bold text-gray-800 flex items-center gap-2">
              <span className="text-3xl">👤</span>
              Account Information
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4 pt-6">
            <div className="p-4 bg-gradient-to-r from-blue-50 to-purple-50 rounded-xl">
              <label className="block text-sm font-semibold text-gray-700 mb-2">Email Address</label>
              <p className="text-gray-800 text-lg font-medium">{user?.email}</p>
              <p className="text-xs text-gray-500 mt-2 flex items-center gap-1">
                <span>📅</span>
                Created:{" "}
                {user?.metadata?.creationTime ? new Date(user.metadata.creationTime).toLocaleDateString() : "N/A"}
              </p>
            </div>
          </CardContent>
        </Card>

        {/* Update Email */}
        <Card className="border-0 shadow-xl hover:shadow-2xl hover:shadow-purple-200/50 transition-all duration-300 mb-6 bg-white/80 backdrop-blur-sm rounded-2xl overflow-hidden">
          <div className="h-2 bg-gradient-to-r from-blue-500 to-cyan-500"></div>
          <CardHeader className="bg-gradient-to-r from-blue-50 to-cyan-50">
            <CardTitle className="text-2xl font-bold text-gray-800 flex items-center gap-2">
              <span className="text-3xl">📧</span>
              Update Email
            </CardTitle>
          </CardHeader>
          <CardContent className="pt-6">
            {isEditingEmail ? (
              <form onSubmit={handleEmailUpdate} className="space-y-4">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">New Email</label>
                  <Input 
                    type="email" 
                    value={newEmail} 
                    onChange={(e) => setNewEmail(e.target.value)} 
                    required 
                    className="h-12 px-4 rounded-xl border-2 border-gray-200 focus:border-blue-400 focus:ring-2 focus:ring-blue-200 transition-all"
                  />
                </div>
                <div className="flex gap-3">
                  <Button
                    type="submit"
                    className="flex-1 h-12 bg-gradient-to-r from-blue-500 to-cyan-500 hover:from-blue-600 hover:to-cyan-600 text-white font-bold rounded-xl shadow-lg shadow-blue-300/50 hover:shadow-blue-400/70 transition-all border-0"
                    disabled={isLoading}
                  >
                    {isLoading ? "Updating..." : "Save Changes"}
                  </Button>
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => {
                      setIsEditingEmail(false)
                      setNewEmail(user?.email || "")
                      setMessage("")
                      setError("")
                    }}
                    className="h-12 px-6 rounded-xl border-2 border-gray-300 hover:bg-gray-50 font-semibold"
                  >
                    Cancel
                  </Button>
                </div>
              </form>
            ) : (
              <Button 
                variant="outline" 
                onClick={() => setIsEditingEmail(true)}
                className="h-12 px-6 rounded-xl border-2 border-blue-300 hover:border-blue-400 hover:bg-blue-50 font-semibold text-blue-600 transition-all"
              >
                Change Email
              </Button>
            )}
          </CardContent>
        </Card>

        {/* Update Password */}
        <Card className="border-0 shadow-xl hover:shadow-2xl hover:shadow-purple-200/50 transition-all duration-300 mb-6 bg-white/80 backdrop-blur-sm rounded-2xl overflow-hidden">
          <div className="h-2 bg-gradient-to-r from-purple-500 to-pink-500"></div>
          <CardHeader className="bg-gradient-to-r from-purple-50 to-pink-50">
            <CardTitle className="text-2xl font-bold text-gray-800 flex items-center gap-2">
              <span className="text-3xl">🔒</span>
              Update Password
            </CardTitle>
          </CardHeader>
          <CardContent className="pt-6">
            {isEditingPassword ? (
              <form onSubmit={handlePasswordUpdate} className="space-y-4">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">New Password</label>
                  <Input
                    type="password"
                    placeholder="••••••••"
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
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
                <div className="flex gap-3">
                  <Button
                    type="submit"
                    className="flex-1 h-12 bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white font-bold rounded-xl shadow-lg shadow-purple-300/50 hover:shadow-purple-400/70 transition-all border-0"
                    disabled={isLoading}
                  >
                    {isLoading ? "Updating..." : "Save Changes"}
                  </Button>
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => {
                      setIsEditingPassword(false)
                      setNewPassword("")
                      setConfirmPassword("")
                      setCurrentPassword("")
                      setMessage("")
                      setError("")
                    }}
                    className="h-12 px-6 rounded-xl border-2 border-gray-300 hover:bg-gray-50 font-semibold"
                  >
                    Cancel
                  </Button>
                </div>
              </form>
            ) : (
              <Button 
                variant="outline" 
                onClick={() => setIsEditingPassword(true)}
                className="h-12 px-6 rounded-xl border-2 border-purple-300 hover:border-purple-400 hover:bg-purple-50 font-semibold text-purple-600 transition-all"
              >
                Change Password
              </Button>
            )}
          </CardContent>
        </Card>

        {/* Messages */}
        {message && (
          <div className="mb-6 p-5 bg-gradient-to-r from-green-50 to-emerald-50 border-2 border-green-300 rounded-2xl shadow-lg">
            <p className="text-green-800 font-semibold flex items-center gap-2">
              <span className="text-xl">✅</span>
              {message}
            </p>
          </div>
        )}
        {error && (
          <div className="mb-6 p-5 bg-gradient-to-r from-red-50 to-pink-50 border-2 border-red-300 rounded-2xl shadow-lg">
            <p className="text-red-800 font-semibold flex items-center gap-2">
              <span className="text-xl">❌</span>
              {error}
            </p>
          </div>
        )}

        {/* Logout */}
        <Card className="border-0 shadow-xl hover:shadow-2xl hover:shadow-red-200/50 transition-all duration-300 bg-white/80 backdrop-blur-sm rounded-2xl overflow-hidden">
          <div className="h-2 bg-linear-to-r from-[#A7C7E7] via-[#CDE2F2] to-[#c5dff3]"></div>
          <CardHeader className="bg-gradient-to-r from-red-50 to-pink-50">
            <CardTitle className="text-2xl font-bold text-gray-800 flex items-center gap-2">
              <span className="text-3xl">🚪</span>
              Logout
            </CardTitle>
          </CardHeader>
          <CardContent className="pt-6">
            <Button 
              onClick={handleLogout} 
              className="w-full h-14 bg-linear-to-r from-[#A7C7E7] via-[#CDE2F2] to-[#c5dff3] hover:from-[#A7C7E7] hover:to-[#c5dff3] text-[#6e95bb] font-bold text-lg rounded-xl shadow-lg shadow-[#A7C7E7]/50 hover:shadow-[#CDE2F2]/70 transition-all border-0"
            >
              Logout from MindMate
            </Button>
          </CardContent>
        </Card>
      </main>
    </div>
  )
}
