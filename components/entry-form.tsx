"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import type { EmotionType } from "@/lib/types"
import { Sparkles, Heart } from "lucide-react"

interface EntryFormProps {
  onSubmit: (title: string, content: string, emotion: EmotionType) => Promise<void>
  initialTitle?: string
  initialContent?: string
  initialEmotion?: EmotionType
  isLoading?: boolean
  buttonText?: string
}

const emotions: { value: EmotionType; label: string; emoji: string; gradient: string }[] = [
  { value: "happy", label: "Happy", emoji: "😊", gradient: "from-yellow-400 to-orange-400" },
  { value: "sad", label: "Sad", emoji: "😢", gradient: "from-blue-400 to-cyan-400" },
  { value: "calm", label: "Calm", emoji: "😌", gradient: "from-green-400 to-emerald-400" },
  { value: "anxious", label: "Anxious", emoji: "😰", gradient: "from-pink-400 to-rose-400" },
  { value: "angry", label: "Angry", emoji: "😠", gradient: "from-red-400 to-pink-400" },
  { value: "neutral", label: "Neutral", emoji: "😐", gradient: "from-gray-400 to-slate-400" },
  { value: "excited", label: "Excited", emoji: "🤩", gradient: "from-orange-400 to-amber-400" },
  { value: "grateful", label: "Grateful", emoji: "🙏", gradient: "from-emerald-400 to-teal-400" },
]

export default function EntryForm({
  onSubmit,
  initialTitle = "",
  initialContent = "",
  initialEmotion = "calm",
  isLoading = false,
  buttonText = "Save Entry",
}: EntryFormProps) {
  const [title, setTitle] = useState(initialTitle)
  const [content, setContent] = useState(initialContent)
  const [emotion, setEmotion] = useState<EmotionType>(initialEmotion)

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    await onSubmit(title, content, emotion)
  }

  const selectedEmotion = emotions.find(e => e.value === emotion) || emotions[2]

  return (
    <Card className="w-full border-0 bg-white/90 backdrop-blur-xl shadow-2xl shadow-purple-200/50 overflow-hidden">
      <div className={`h-2 bg-gradient-to-r ${selectedEmotion.gradient}`}></div>
      
      <CardHeader className="border-b border-gray-100 pb-6 bg-gradient-to-br from-blue-50/50 via-purple-50/50 to-pink-50/50">
        <div className="flex items-center gap-3 mb-2">
          <div className="relative">
            <div className="absolute inset-0 bbg-linear-to-r from-[#A7C7E7] via-[#CDE2F2] to-[#c5dff3] rounded-2xl blur-lg opacity-50"></div>
            <div className="relative text-4xl">✍️</div>
          </div>
          <CardTitle className="text-4xl sm:text-4xl font-extrabold bg-linear-to-r from-[#A7C7E7] via-[#CDE2F2] to-[#abd4f3] bg-clip-text text-transparent">
            Journal Entry
          </CardTitle>
        </div>
        <p className="text-gray-600 flex items-center gap-2 ml-14">
          <Heart className="w-4 h-4 text-pink-500" />
          Express your thoughts and feelings freely
        </p>
      </CardHeader>
      
      <CardContent className="pt-8 space-y-8">
        <form onSubmit={handleSubmit} className="space-y-8">
          {/* Title Input */}
          <div className="space-y-3">
            <label className="block text-base font-bold text-gray-800 flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-purple-500" />
              Title
            </label>
            <Input
              type="text"
              placeholder="What's on your mind today?"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
              maxLength={100}
              className="h-14 text-lg border-2 border-gray-200 focus:border-purple-400 focus:ring-4 focus:ring-purple-100 rounded-2xl transition-all duration-300 bg-white/50 backdrop-blur-sm"
            />
          </div>

          {/* Emotion Selector - Beautiful Grid */}
          <div className="space-y-4">
            <label className="block text-base font-bold text-gray-800 flex items-center gap-2">
              <span className="text-xl">💭</span>
              How are you feeling?
            </label>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {emotions.map((e) => (
                <button
                  key={e.value}
                  type="button"
                  onClick={() => setEmotion(e.value)}
                  className={`relative group flex flex-col items-center gap-2 px-4 py-5 rounded-2xl border-2 transition-all duration-300 ${
                    emotion === e.value
                      ? `bg-gradient-to-br ${e.gradient} border-transparent shadow-xl shadow-purple-200/50 scale-105`
                      : "border-gray-200 hover:border-purple-300 hover:bg-purple-50/50 hover:scale-105"
                  }`}
                >
                  {emotion === e.value && (
                    <div className={`absolute inset-0 bg-gradient-to-br ${e.gradient} opacity-20 blur-xl rounded-2xl`}></div>
                  )}
                  <span className={`text-4xl transform group-hover:scale-110 transition-transform relative z-10 ${emotion === e.value ? 'animate-bounce' : ''}`}>
                    {e.emoji}
                  </span>
                  <span className={`text-sm font-bold relative z-10 ${
                    emotion === e.value ? 'text-white' : 'text-gray-700'
                  }`}>
                    {e.label}
                  </span>
                </button>
              ))}
            </div>
          </div>

          {/* Content Textarea - Beautiful */}
          <div className="space-y-3">
            <label className="block text-base font-bold text-gray-800 flex items-center gap-2">
              <span className="text-xl">📝</span>
              Your Thoughts
            </label>
            <div className="relative">
              <textarea
                placeholder="Pour your heart out... What happened today? How do you feel about it? What are you grateful for?"
                value={content}
                onChange={(e) => setContent(e.target.value)}
                required
                rows={12}
                maxLength={5000}
                className="w-full px-5 py-4 text-base border-2 border-gray-200 focus:border-purple-400 focus:ring-4 focus:ring-purple-100 rounded-2xl resize-none transition-all duration-300 leading-relaxed bg-white/50 backdrop-blur-sm"
              />
              <Sparkles className="absolute top-4 right-4 w-5 h-5 text-purple-300 animate-pulse" />
            </div>
            <div className="flex justify-between items-center px-2">
              <p className="text-sm text-gray-500 flex items-center gap-2">
                <span className="text-pink-500">💖</span>
                Your thoughts are safe and private
              </p>
              <p className={`text-sm font-bold ${
                content.length > 4500 ? 'text-red-500' : 'text-purple-600'
              }`}>
                {content.length}/5000
              </p>
            </div>
          </div>

          {/* Submit Button - Super Beautiful */}
          <Button 
            type="submit" 
            className="relative w-full h-16 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 hover:from-blue-600 hover:via-purple-600 hover:to-pink-600 text-white font-bold text-lg shadow-2xl hover:shadow-purple-500/50 rounded-2xl overflow-hidden group transition-all duration-300 disabled:opacity-50"
            disabled={isLoading}
          >
            <div className="absolute inset-0 bg-gradient-to-r from-pink-500 via-purple-500 to-blue-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            <span className="relative z-10 flex items-center justify-center gap-3">
              {isLoading ? (
                <>
                  <span className="animate-spin text-2xl">⏳</span>
                  <span>Saving your thoughts...</span>
                </>
              ) : (
                <>
                  <span className="text-2xl">✨</span>
                  <span>{buttonText}</span>
                </>
              )}
            </span>
          </Button>
        </form>
      </CardContent>
    </Card>
  )
}
