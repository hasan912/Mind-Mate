"use client"

import { useEffect, useState } from "react"
import { useAuth } from "@/components/auth-context"
import { getEntries } from "@/lib/firestore-utils"
import type { JournalEntry, EmotionType } from "@/lib/types"
import Navigation from "@/components/navigation"
import MoodChart from "@/components/mood-chart"
import { ProtectedRoute } from "@/components/protected-route"
import { Card, CardContent, CardHeader } from "@/components/ui/card"

export default function MoodStatsPage() {
  return (
    <ProtectedRoute>
      <MoodStatsContent />
    </ProtectedRoute>
  )
}

function MoodStatsContent() {
  const { user } = useAuth()
  const [entries, setEntries] = useState<JournalEntry[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [emotionStats, setEmotionStats] = useState<Record<string, number>>({})

  useEffect(() => {
    if (!user) return

    async function loadData() {
      try {
        const userEntries = await getEntries(user.uid)
        setEntries(userEntries)

        // Calculate emotion frequencies
        const stats: Record<string, number> = {
          happy: 0,
          sad: 0,
          calm: 0,
          angry: 0,
          neutral: 0,
          excited: 0,
          anxious: 0,
          grateful: 0,
        }

        userEntries.forEach((entry) => {
          stats[entry.emotion]++
        })

        setEmotionStats(stats)
      } catch (error) {
        console.error("Failed to load stats:", error)
      } finally {
        setIsLoading(false)
      }
    }

    loadData()
  }, [user])

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-[#F5F7F8]">
        <div className="text-center">
          <div className="animate-spin text-4xl mb-4">🧠</div>
          <p className="text-[#6B7280]">Loading your mood insights...</p>
        </div>
      </div>
    )
  }

  const totalEntries = entries.length
  const emotionLabels: Record<EmotionType, { label: string; emoji: string; color: string }> = {
    happy: { label: "Happy", emoji: "😊", color: "#FFD89C" },
    sad: { label: "Sad", emoji: "😢", color: "#A7C7E7" },
    calm: { label: "Calm", emoji: "😌", color: "#B5E7D5" },
    anxious: { label: "Anxious", emoji: "😰", color: "#E6B8C5" },
    angry: { label: "Angry", emoji: "😠", color: "#F0B8B8" },
    neutral: { label: "Neutral", emoji: "😐", color: "#D4D9DD" },
    excited: { label: "Excited", emoji: "🤩", color: "#FAC898" },
    grateful: { label: "Grateful", emoji: "🙏", color: "#C9E4CA" },
  }

  return (
    <div className="min-h-screen bg-[#F5F7F8]">
      <Navigation />
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        <div className="mb-8">
          <h1 className="text-3xl sm:text-4xl font-bold text-[#2C2C2C] mb-2">
            Mood Insights
          </h1>
          <p className="text-[#6B7280]">
            {totalEntries === 0
              ? "Start journaling to see your mood trends ✨"
              : `Based on ${totalEntries} journal ${totalEntries === 1 ? 'entry' : 'entries'}`}
          </p>
        </div>

        {totalEntries === 0 ? (
          <Card className="border-[#E2E8F0] bg-white shadow-sm">
            <CardContent className="py-16 text-center">
              <div className="text-6xl mb-4">📊</div>
              <h3 className="text-xl font-semibold text-[#2C2C2C] mb-2">
                No Data Yet
              </h3>
              <p className="text-[#6B7280] mb-6 max-w-md mx-auto">
                Create some journal entries to see your mood trends and emotional patterns
              </p>
            </CardContent>
          </Card>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Chart Section */}
            <div className="lg:col-span-2">
              <MoodChart data={emotionStats} />
            </div>

            {/* Stats Sidebar */}
            <div className="space-y-4">
              <Card className="border-[#E2E8F0] shadow-lg bg-white">
                <CardHeader className="border-b border-[#F5F7F8] pb-4">
                  <h2 className="text-lg font-semibold text-[#2C2C2C]">
                    Emotion Breakdown
                  </h2>
                </CardHeader>
                <CardContent className="pt-4 space-y-3">
                  {Object.entries(emotionStats)
                    .sort(([, a], [, b]) => b - a)
                    .filter(([, count]) => count > 0)
                    .map(([emotion, count]) => {
                      const emotionData = emotionLabels[emotion as EmotionType]
                      const percentage = totalEntries > 0 ? Math.round((count / totalEntries) * 100) : 0
                      return (
                        <div key={emotion} className="group hover:bg-[#F5F7F8] p-3 rounded-xl transition-colors">
                          <div className="flex items-center justify-between mb-2">
                            <div className="flex items-center gap-2">
                              <span className="text-xl">{emotionData.emoji}</span>
                              <span className="text-[#2C2C2C] font-medium">
                                {emotionData.label}
                              </span>
                            </div>
                            <div className="flex items-center gap-2">
                              <span className="font-semibold text-[#9DB2BF]">{count}</span>
                              <span className="text-[#6B7280] text-sm">
                                ({percentage}%)
                              </span>
                            </div>
                          </div>
                          <div className="w-full bg-[#E2E8F0] rounded-full h-2 overflow-hidden">
                            <div
                              className="h-full rounded-full transition-all duration-500"
                              style={{
                                width: `${percentage}%`,
                                backgroundColor: emotionData.color,
                              }}
                            />
                          </div>
                        </div>
                      )
                    })}
                </CardContent>
              </Card>
            </div>
          </div>
        )}
      </main>
    </div>
  )
}
