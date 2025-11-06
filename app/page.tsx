"use client"

import { useAuth } from "@/components/auth-context"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { useEffect } from "react"

export default function Home() {
  const { user, loading } = useAuth()
  const router = useRouter()

  useEffect(() => {
    if (!loading && user) {
      router.push("/dashboard")
    }
  }, [loading, user, router])


  if (user) {
    return null
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 relative overflow-hidden">
      {/* Animated Background Orbs */}
      <div className="absolute top-20 left-10 w-72 h-72 bg-blue-400/20 rounded-full blur-3xl animate-float"></div>
      <div className="absolute bottom-20 right-10 w-96 h-96 bg-purple-400/20 rounded-full blur-3xl animate-float" style={{ animationDelay: '2s' }}></div>
      <div className="absolute top-1/2 left-1/2 w-80 h-80 bg-pink-400/20 rounded-full blur-3xl animate-float" style={{ animationDelay: '4s' }}></div>

      <div className="relative z-10  max-w-6xl mx-auto px-4 py-16">
        <header className="text-center mb-16">
          <div className="mb-6 inline-block">
            <div className="text-7xl animate-bounce">🧠</div>
          </div>
          <h1 className="text-6xl md:text-7xl font-bold bg-linear-to-r from-[#A7C7E7] via-[#CDE2F2] to-[#c5dff3] bg-clip-text text-transparent mb-6 animate-glow">
            MindMate
          </h1>
          <p className="text-xl md:text-2xl text-gray-700 mb-10 max-w-3xl mx-auto leading-relaxed">
            Your Personal Mental Health Journal for Tracking Emotions and Reflections ✨
          </p>
          <div className="flex gap-4 justify-center flex-wrap">
            <Link href="/signup">
              <Button className="bg-linear-to-r from-[#A7C7E7] via-[#aec6d8] to-[#a4cff0] hover:from-[#A7C7E7] hover:to-[#c5dff3] text-white  px-10 py-7 text-lg font-bold rounded-2xl shadow-2xl shadow-[#A7C7E7]-300/50 hover:shadow-[#A7C7E7]-400/70 hover:scale-105 transition-all duration-300 border-0">
                Get Started 🚀
              </Button>
            </Link>
            <Link href="/login">
              <Button variant="outline" className="px-10 py-7 text-lg font-semibold bg-white/80 backdrop-blur-sm border-2 border-[#CDE2F2] text-[#A7C7E7] hover:bg-purple-50 hover:text-[#658db6] rounded-2xl transition-all duration-300">
                Sign In
              </Button>
            </Link>
          </div>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-20">
          <div className="group relative bg-white/80 backdrop-blur-sm rounded-2xl p-8 border-0 shadow-xl hover:shadow-2xl hover:shadow-blue-200/50 transition-all duration-500 hover:-translate-y-3 overflow-hidden">
            <div className="absolute inset-0 bg-linear-to-br from-blue-400/10 to-cyan-400/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
            <div className="relative">
              <div className="text-5xl mb-4 group-hover:scale-110 group-hover:rotate-3 transition-transform duration-300">📔</div>
              <h3 className="text-2xl font-bold text-gray-800 mb-3 group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-blue-600 group-hover:to-cyan-600 group-hover:bg-clip-text transition-all">
                Daily Journaling
              </h3>
              <p className="text-gray-600 leading-relaxed">
                Capture your thoughts, feelings, and reflections in a safe and private space.
              </p>
            </div>
          </div>

          <div className="group relative bg-white/80 backdrop-blur-sm rounded-2xl p-8 border-0 shadow-xl hover:shadow-2xl hover:shadow-purple-200/50 transition-all duration-500 hover:-translate-y-3 overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-purple-400/10 to-pink-400/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
            <div className="relative">
              <div className="text-5xl mb-4 group-hover:scale-110 group-hover:rotate-3 transition-transform duration-300">📊</div>
              <h3 className="text-2xl font-bold text-gray-800 mb-3 group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-purple-600 group-hover:to-pink-600 group-hover:bg-clip-text transition-all">
                Mood Tracking
              </h3>
              <p className="text-gray-600 leading-relaxed">
                Visualize your emotional patterns and understand your mood trends over time.
              </p>
            </div>
          </div>

          <div className="group relative bg-white/80 backdrop-blur-sm rounded-2xl p-8 border-0 shadow-xl hover:shadow-2xl hover:shadow-pink-200/50 transition-all duration-500 hover:-translate-y-3 overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-pink-400/10 to-rose-400/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
            <div className="relative">
              <div className="text-5xl mb-4 group-hover:scale-110 group-hover:rotate-3 transition-transform duration-300">🔍</div>
              <h3 className="text-2xl font-bold text-gray-800 mb-3 group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-pink-600 group-hover:to-rose-600 group-hover:bg-clip-text transition-all">
                Easy Search
              </h3>
              <p className="text-gray-600 leading-relaxed">
                Find past entries quickly with powerful search and filtering capabilities.
              </p>
            </div>
          </div>
        </div>

        <div className="relative bg-linear-to-r from-[#A7C7E7] via-[#CDE2F2] to-[#c5dff3]  rounded-3xl p-12 text-center mt-20 shadow-2xl shadow-[#A7C7E7]-300/50 overflow-hidden">
          <div className="absolute inset-0 bg-white/10 backdrop-blur-sm"></div>
          <div className="relative z-10">
            <h2 className="text-4xl font-bold text-[#3c4d5e] mb-4">Start Your Mental Wellness Journey Today ✨</h2>
            <p className="text-[#3c4d5e]/50 mb-8 text-lg max-w-2xl mx-auto">
              Take the first step towards better mental health and self-awareness. Join thousands of users who track their emotions daily!
            </p>
            <Link href="/signup">
              <Button className="bg-white text-[#3c4d5e] hover:bg-gray-200 px-10 py-7 text-lg font-bold rounded-2xl shadow-2xl hover:shadow-white/50 hover:scale-105 transition-all duration-300 border-0">
                Create Account Now 🎉
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
