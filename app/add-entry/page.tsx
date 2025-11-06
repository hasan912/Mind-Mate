"use client"

import { useState } from "react"
import { useAuth } from "@/components/auth-context"
import { useRouter } from "next/navigation"
import { addEntry } from "@/lib/firestore-utils"
import type { EmotionType } from "@/lib/types"
import EntryForm from "@/components/entry-form"
import Navigation from "@/components/navigation"
import { ProtectedRoute } from "@/components/protected-route"

export default function AddEntryPage() {
  return (
    <ProtectedRoute>
      <AddEntryContent />
    </ProtectedRoute>
  )
}

function AddEntryContent() {
  const { user } = useAuth()
  const router = useRouter()
  const [isLoading, setIsLoading] = useState(false)

  async function handleSubmit(title: string, content: string, emotion: EmotionType) {
    if (!user) return

    setIsLoading(true)
    try {
      await addEntry(user.uid, title, content, emotion)
      router.push("/dashboard")
    } catch (error) {
      console.error("Failed to create entry:", error)
      alert("Failed to save entry. Please try again.")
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
        <p className="mt-6 text-gray-600 font-medium">Loading Entry...</p>
      </div>
    
    )
  }

  return (
    <div className="min-h-screen bg-[#F5F7F8]">
      <Navigation />
      <main className="max-w-3xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
        <div className="mb-6">
          <h1 className="text-4xl font-bold text-[#A7C7E7] mb-2">
            New Entry
          </h1>
          <p className="text-[#6B7280]">
            Take a mindful moment to reflect on your day
          </p>
        </div>
        <EntryForm onSubmit={handleSubmit} isLoading={isLoading} buttonText="Create Entry" />
      </main>
    </div>
  )
}
