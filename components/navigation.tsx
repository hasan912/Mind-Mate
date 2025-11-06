"use client"

import { useAuth } from "@/components/auth-context"
import { signOut } from "firebase/auth"
import { auth } from "@/lib/firebase"
import Link from "next/link"
import { useRouter, usePathname } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { useState } from "react"
import { Home, BarChart3, User, LogOut, Menu, X, PenSquare, Sparkles } from "lucide-react"
import { onAuthStateChanged } from "firebase/auth"

export default function Navigation() {
  const { user } = useAuth()
  const router = useRouter()
  const pathname = usePathname()
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  async function handleLogout() {
    try {
      // First navigate to home
      router.push('/')
      // Then sign out
      await signOut(auth)
      // Force a full page reload to ensure all auth state is cleared
      window.location.href = '/'
    } catch (error) {
      console.error("Failed to logout:", error)
      // Even if there's an error, still redirect to home
      window.location.href = '/'
    }
  }

  const isActive = (path: string) => pathname === path

  const navItems = [
    { href: "/dashboard", label: "Home", icon: Home },
    { href: "/add-entry", label: "New Entry", icon: PenSquare },
    { href: "/mood-stats", label: "Insights", icon: BarChart3 },
    { href: "/profile", label: "Profile", icon: User },
  ]

  return (
    <nav className="bg-white/80 backdrop-blur-xl border-b border-blue-100 sticky top-0 z-50 shadow-lg shadow-purple-100/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo - More Engaging */}
          <Link
            href="/dashboard"
            className="flex items-center gap-3 group"
          >
            <div className="relative">
              <div className="absolute inset-0 bg-linear-to-r from-[#A7C7E7] via-[#CDE2F2] to-[#c5dff3] rounded-2xl blur-xl opacity-70 group-hover:opacity-90 transition-opacity"></div>
              <div className="relative text-4xl transform group-hover:scale-110 transition-transform animate-float">
                🧠
              </div>
            </div>
            <div className="hidden sm:block">
              <span className="text-2xl font-bold bg-linear-to-r from-[#A7C7E7] via-[#CDE2F2] to-[#c5dff3] bg-clip-text text-transparent">
                MindMate
              </span>
              <div className="flex items-center gap-1 text-xs text-gray-500">
                <Sparkles className="w-3 h-3" />
                <span>Your Mental Wellness Companion</span>
              </div>
            </div>
          </Link>

          {/* Desktop Navigation - Beautiful Buttons */}
          <div className="hidden md:flex items-center gap-2">
            {navItems.map((item) => {
              const Icon = item.icon
              const active = isActive(item.href)
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`relative flex items-center gap-2 px-5 py-2.5 rounded-2xl font-medium transition-all duration-300 ${
                    active
                      ? "text-white"
                      : "text-gray-600 hover:text-gray-900 hover:bg-gradient-to-r hover:from-[#A7C7E7]/20 hover:to-[#E8F0F6]/20"
                  }`}
                >
                  {active && (
                    <div className="absolute inset-0 bg-linear-to-r from-[#A7C7E7] via-[#CDE2F2] to-[#c5dff3] rounded-2xl shadow-lg shadow--500/30"></div>
                  )}  
                  <Icon className={`w-4 h-4 relative z-10 ${active ? "animate-bounce" : ""}`} />
                  <span className="text-sm relative z-10">{item.label}</span>
                </Link>
              )
            })}
          </div>

          {/* User Profile & Logout - Beautiful */}
          <div className="hidden md:flex items-center gap-3">
            <div className="relative">
              <div className="absolute inset-0 bg-linear-to-r from-[#A7C7E7] via-[#CDE2F2] to-[#c5dff3] rounded-full blur-md opacity-50"></div>
              <Avatar className="h-10 w-10 border-2 border-white shadow-lg relative">
                <AvatarFallback className="bg-linear-to-r from-[#A7C7E7] via-[#CDE2F2] to-[#c5dff3] hover:from-[#A7C7E7] hover:via-[#CDE2F2] hover:to-[#c5dff3] shadow-xl hover:shadow-2xl shadow-[#A7C7E7]-500/50 transition-all duration-300 text-[#6e95bb] text-sm font-bold">
                  {user?.email?.[0].toUpperCase() || "U"}
                </AvatarFallback>
              </Avatar>
            </div>
            <Button
              variant="ghost"
              size="sm"
              onClick={handleLogout}
              className="text-gray-600 hover:text-red-500 hover:bg-red-50 rounded-xl transition-all"
            >
              <LogOut className="w-4 h-4" />
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2 text-gray-600 hover:text-purple-600 hover:bg-purple-50 rounded-xl transition-all"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label="Toggle menu"
          >
            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Menu - Beautiful */}
        {isMenuOpen && (
          <div className="md:hidden py-4 space-y-2 animate-in slide-in-from-top-5 duration-300">
            {navItems.map((item) => {
              const Icon = item.icon
              const active = isActive(item.href)
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setIsMenuOpen(false)}
                  className={`flex items-center gap-3 px-4 py-3 rounded-2xl transition-all duration-300 ${
                    active
                      ? "bg-gradient-to-r from-blue-500 to-purple-500 text-white shadow-lg"
                      : "text-gray-600 hover:bg-gradient-to-r hover:from-blue-50 hover:to-purple-50"
                  }`}
                >
                  <Icon className="w-5 h-5" />
                  <span className="font-medium">{item.label}</span>
                </Link>
              )
            })}
            <div className="flex items-center gap-3 px-4 py-3 border-t border-gray-100 mt-2 pt-4">
              <Avatar className="h-9 w-9 border-2 border-purple-200">
                <AvatarFallback className="bg-gradient-to-br from-blue-400 to-purple-500 text-white text-sm">
                  {user?.email?.[0].toUpperCase() || "U"}
                </AvatarFallback>
              </Avatar>
              <span className="text-sm text-gray-600 flex-1">{user?.email}</span>
            </div>
            <Button
              variant="outline"
              size="sm"
              onClick={handleLogout}
              className="w-full justify-start gap-3 border-red-200 text-red-600 hover:bg-red-50 hover:border-red-300 rounded-xl"
            >
              <LogOut className="w-4 h-4" />
              Logout
            </Button>
          </div>
        )}
      </div>
    </nav>
  )
}
