"use client"

import { useEffect, useState } from "react"
import { useAuth } from "@/components/auth-context"
import { useRouter } from "next/navigation"
import { getEntries, deleteEntry } from "@/lib/firestore-utils"
import type { JournalEntry, EmotionType } from "@/lib/types"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import EntryCard from "@/components/entry-card"
import Navigation from "@/components/navigation"
import SearchFilter from "@/components/search-filter"
import { ProtectedRoute } from "@/components/protected-route"

export default function DashboardPage() {
  return (
    <ProtectedRoute>
      <DashboardContent />
    </ProtectedRoute>
  )
}

function DashboardContent() {
  const { user, loading } = useAuth()
  const router = useRouter()
  const [allEntries, setAllEntries] = useState<JournalEntry[]>([])
  const [filteredEntries, setFilteredEntries] = useState<JournalEntry[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [searchQuery, setSearchQuery] = useState("")
  const [emotionFilter, setEmotionFilter] = useState<EmotionType | "all">("all")
  const [dateFilter, setDateFilter] = useState<"all" | "week" | "month" | "year">("all")

  useEffect(() => {
    if (!user) return

    async function loadEntries() {
      try {
        const userEntries = await getEntries(user.uid)
        setAllEntries(userEntries)
        setFilteredEntries(userEntries)
      } catch (error) {
        console.error("Failed to load entries:", error)
      } finally {
        setIsLoading(false)
      }
    }

    loadEntries()
  }, [user])

  useEffect(() => {
    let filtered = allEntries

    // Apply emotion filter
    if (emotionFilter !== "all") {
      filtered = filtered.filter((entry) => entry.emotion === emotionFilter)
    }

    // Apply date filter
    const now = new Date()
    if (dateFilter !== "all") {
      const daysAgo = dateFilter === "week" ? 7 : dateFilter === "month" ? 30 : 365
      const cutoffDate = new Date(now.getTime() - daysAgo * 24 * 60 * 60 * 1000)
      filtered = filtered.filter((entry) => new Date(entry.date) >= cutoffDate)
    }

    // Apply search filter
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase()
      filtered = filtered.filter(
        (entry) => entry.title.toLowerCase().includes(query) || entry.content.toLowerCase().includes(query),
      )
    }

    setFilteredEntries(filtered)
  }, [allEntries, searchQuery, emotionFilter, dateFilter])

  async function handleDelete(entryId: string) {
    if (confirm("Are you sure you want to delete this entry?")) {
      try {
        await deleteEntry(entryId)
        setAllEntries(allEntries.filter((e) => e.id !== entryId))
      } catch (error) {
        console.error("Failed to delete entry:", error)
      }
    }
  }

  function handleReset() {
    setSearchQuery("")
    setEmotionFilter("all")
    setDateFilter("all")
  }

  if (loading || isLoading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen bg-linear-to-br from-blue-50 via-purple-50 to-pink-50">
        <div className="relative">
          <div className="absolute inset-0 bg-linear-to-r from-[#A7C7E7] via-[#CDE2F2] to-[#E8F0F6] rounded-full blur-2xl opacity-30 animate-pulse"></div>
          <div className="relative text-6xl animate-bounce">🧠</div>
        </div>
        <p className="mt-6 text-gray-600 font-medium">Loading your journal...</p>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-linear-to-br from-blue-50 via-purple-50 to-pink-50">
      <Navigation />
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        {/* Beautiful Header Section */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-6 mb-10">
          <div className="relative">
            <div className="absolute -inset-4 bg-linear-to-r from-[#A7C7E7] via-[#CDE2F2] to-[#c8e4fa] rounded-3xl opacity-10 blur-2xl"></div>
            <div className="relative">
              <h1 className="text-4xl sm:text-5xl font-extrabold bg-linear-to-r from-[#A7C7E7] via-[#CDE2F2] to-[#c5dff3] bg-clip-text text-transparent mb-3">
                Your Journey
              </h1>
              <p className="text-gray-600 flex items-center gap-2">
                {filteredEntries.length === 0
                  ? allEntries.length === 0
                    ? "🌟 Begin your mindful journey today"
                    : "🔍 No entries match your filters"
                  : `✨ ${filteredEntries.length} ${filteredEntries.length === 1 ? 'beautiful moment' : 'beautiful moments'} captured`
                }
              </p>
            </div>
          </div>
          <Link href="/add-entry">
            <Button className="relative group text-[#ffffff] bg-linear-to-r from-[#A7C7E7] via-[#CDE2F2] to-[#c5dff3] hover:from-[#A7C7E7] hover:via-[#CDE2F2] hover:to-[#c5dff3] shadow-xl hover:shadow-2xl shadow-[#A7C7E7]-500/50 transition-all duration-300 px-8 py-6 text-lg rounded-2xl font-bold">
              <span className="relative z-10 flex items-center gap-2">
                <span className="text-2xl ">✨</span>
                New Entry
              </span>
              <div className="absolute inset-0 bg-linear-to-r from-[#A7C7E7] via-[#CDE2F2] to-[#c5dff3] rounded-2xl opacity-0 group-hover:opacity-100 blur-xl transition-opacity duration-300"></div>
            </Button>
          </Link>
        </div>

        {/* Search & Filter Section */}
        <div className="mb-10">
          <SearchFilter
            onSearch={setSearchQuery}
            onEmotionFilter={setEmotionFilter}
            onDateFilter={setDateFilter}
            onReset={handleReset}
          />
        </div>

        {/* Entries Grid or Empty State */}
        {filteredEntries.length === 0 ? (
          <div className="relative flex flex-col items-center justify-center py-20 sm:py-32 bg-white/50 backdrop-blur-sm rounded-3xl border-2 border-dashed border-purple-200 overflow-hidden">
            <div className="absolute inset-0 bg-linear-to-br from-blue-50 via-purple-50 to-pink-50 opacity-50"></div>
            <div className="relative z-10 text-center">
              <div className="text-8xl sm:text-9xl mb-6 animate-float">🧠</div>
              <h3 className="text-2xl sm:text-3xl font-bold bg-linear-to-r from-[#A7C7E7] via-[#CDE2F2] to-[#c5dff3] bg-clip-text text-transparent mb-3">
                {allEntries.length === 0 ? "Start Your Wellness Journey" : "No Matches Found"}
              </h3>
              <p className="text-gray-600 text-lg max-w-md mb-8 px-4">
                {allEntries.length === 0
                  ? "Every great journey begins with a single step. Create your first journal entry and track your mental wellness."
                  : "Try adjusting your filters to discover more moments from your journey"}
              </p>
              {allEntries.length === 0 ? (
                <Link href="/add-entry">
                  <Button className="bg-linear-to-r from-[#A7C7E7] via-[#CDE2F2] to-[#c5dff3] hover:from-[#A7C7E7] hover:to-[#c5dff3] text-[#6e95bb] px-10 py-6 text-lg rounded-2xl shadow-xl hover:shadow-2xl shadow-purple-500/50 font-bold transition-all duration-300">
                    ✨ Create First Entry
                  </Button>
                </Link>
              ) : (
                <Button 
                  onClick={handleReset}
                  variant="outline"
                  className="border-2 border-[#CDE2F2] text-[#A7C7E7] hover:bg-purple-50 hover:text-[#658db6] px-10 py-6 text-lg rounded-2xl font-bold transition-all duration-300"
                >
                  🔄 Clear All Filter
                </Button>
              )}
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {filteredEntries.map((entry, index) => (
              <div 
                key={entry.id}
                className="animate-in fade-in slide-in-from-bottom-4 duration-500"
                style={{ animationDelay: `${index * 50}ms` }}
              >
                <EntryCard entry={entry} onDelete={handleDelete} />
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  )
}
