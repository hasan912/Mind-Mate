"use client"

import { useEffect, useState } from "react"
import { useAuth } from "@/components/auth-context"
import { useRouter, useParams } from "next/navigation"
import { doc, getDoc } from "firebase/firestore"
import { db } from "@/lib/firebase"
import { updateEntry } from "@/lib/firestore-utils"
import type { JournalEntry, EmotionType } from "@/lib/types"
import EntryForm from "@/components/entry-form"
import Navigation from "@/components/navigation"
import { ProtectedRoute } from "@/components/protected-route"

export default function EditEntryPage() {
  return (
    <ProtectedRoute>
      <EditEntryContent />
    </ProtectedRoute>
  )
}

function EditEntryContent() {
  const { user } = useAuth()
  const router = useRouter()
  const params = useParams()
  const entryId = params.id as string
  const [entry, setEntry] = useState<JournalEntry | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    if (!entryId) return

    async function loadEntry() {
      try {
        const docRef = doc(db, "entries", entryId)
        const docSnap = await getDoc(docRef)

        if (docSnap.exists()) {
          setEntry({ id: docSnap.id, ...docSnap.data() } as JournalEntry)
        }
      } catch (error) {
        console.error("Failed to load entry:", error)
      } finally {
        setIsLoading(false)
      }
    }

    loadEntry()
  }, [entryId])

  async function handleSubmit(title: string, content: string, emotion: EmotionType) {
    if (!entryId) return

    setIsLoading(true)
    try {
      await updateEntry(entryId, title, content, emotion)
      router.push("/dashboard")
    } catch (error) {
      console.error("Failed to update entry:", error)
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
        <p className="mt-6 text-gray-600 font-medium">Loading Edit...</p>
      </div>
    
    )
  }

  if (!entry) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <p className="text-color-neutral-700">Entry not found</p>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-color-neutral-50">
      <Navigation />
      <main className="max-w-2xl mx-auto px-4 py-8">
        <EntryForm
          onSubmit={handleSubmit}
          initialTitle={entry.title}
          initialContent={entry.content}
          initialEmotion={entry.emotion}
          isLoading={isLoading}
          buttonText="Update Entry"
        />
      </main>
    </div>
  )
}
