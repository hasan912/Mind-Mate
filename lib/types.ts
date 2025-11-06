export interface JournalEntry {
  id: string
  userId: string
  title: string
  content: string
  emotion: "happy" | "sad" | "calm" | "angry" | "neutral" | "excited" | "anxious" | "grateful"
  date: string
  createdAt: number
  updatedAt: number
}

export type EmotionType = "happy" | "sad" | "calm" | "angry" | "neutral" | "excited" | "anxious" | "grateful"
