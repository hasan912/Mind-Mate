"use client"

import Link from "next/link"
import type { JournalEntry } from "@/lib/types"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Calendar, Edit3, Trash2, Sparkles } from "lucide-react"

interface EntryCardProps {
  entry: JournalEntry
  onDelete: (id: string) => void
}

const emotionConfig: Record<string, { label: string; emoji: string; gradient: string; shadow: string }> = {
  happy: { 
    label: "Happy", 
    emoji: "😊", 
    gradient: "from-yellow-400 to-orange-400",
    shadow: "shadow-yellow-200"
  },
  sad: { 
    label: "Sad", 
    emoji: "😢", 
    gradient: "from-blue-400 to-cyan-400",
    shadow: "shadow-blue-200"
  },
  calm: { 
    label: "Calm", 
    emoji: "😌", 
    gradient: "from-green-400 to-emerald-400",
    shadow: "shadow-green-200"
  },
  anxious: { 
    label: "Anxious", 
    emoji: "😰", 
    gradient: "from-pink-400 to-rose-400",
    shadow: "shadow-pink-200"
  },
  angry: { 
    label: "Angry", 
    emoji: "😠", 
    gradient: "from-red-400 to-pink-400",
    shadow: "shadow-red-200"
  },
  neutral: { 
    label: "Neutral", 
    emoji: "😐", 
    gradient: "from-gray-400 to-slate-400",
    shadow: "shadow-gray-200"
  },
  excited: { 
    label: "Excited", 
    emoji: "🤩", 
    gradient: "from-orange-400 to-amber-400",
    shadow: "shadow-orange-200"
  },
  grateful: { 
    label: "Grateful", 
    emoji: "🙏", 
    gradient: "from-emerald-400 to-teal-400",
    shadow: "shadow-emerald-200"
  },
}

export default function EntryCard({ entry, onDelete }: EntryCardProps) {
  const emotion = emotionConfig[entry.emotion] || emotionConfig.neutral
  const formattedDate = new Date(entry.date).toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  })

  return (
    <Card className="group relative border-0 bg-white/80 backdrop-blur-sm hover:bg-white hover:shadow-2xl hover:shadow-purple-200/50 transition-all duration-500 hover:-translate-y-2 overflow-hidden">
      {/* Beautiful Gradient Top Bar */}
      <div className={`h-2 bg-gradient-to-r ${emotion.gradient}`}></div>
      
      {/* Glow Effect on Hover */}
      <div className={`absolute inset-0 bg-gradient-to-br ${emotion.gradient} opacity-0 group-hover:opacity-5 transition-opacity duration-500 pointer-events-none`}></div>
      
      <CardHeader className="pb-3 relative">
        <div className="flex items-start justify-between gap-3">
          <div className="flex-1 min-w-0">
            <CardTitle className="text-lg font-bold text-gray-800 line-clamp-2 mb-3 group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-blue-600 group-hover:to-purple-600 group-hover:bg-clip-text transition-all duration-300">
              {entry.title}
            </CardTitle>
            <div className="flex items-center gap-2 text-sm text-gray-500">
              <Calendar className="w-3.5 h-3.5" />
              <span>{formattedDate}</span>
            </div>
          </div>
          <div className={`relative flex items-center gap-2 px-4 py-2 rounded-2xl bg-gradient-to-r ${emotion.gradient} ${emotion.shadow} shadow-lg shrink-0 transform group-hover:scale-110 transition-transform duration-300`}>
            <span className="text-2xl">{emotion.emoji}</span>
            <span className="hidden sm:inline text-sm font-bold text-white">{emotion.label}</span>
          </div>
        </div>
      </CardHeader>
      
      <CardContent className="pt-0 relative">
        <div className="relative">
          <Sparkles className="absolute -top-2 -right-2 w-4 h-4 text-purple-400 opacity-0 group-hover:opacity-100 transition-opacity animate-pulse" />
          <p className="text-gray-600 text-sm leading-relaxed line-clamp-3 mb-4">
            {entry.content}
          </p>
        </div>
        
        <div className="flex gap-2 pt-3 border-t border-gray-100">
          <Link href={`/edit/${entry.id}`} className="flex-1">
            <Button 
              variant="outline" 
              size="sm"
              className="w-full bg-gradient-to-r from-blue-50 to-purple-50 border-purple-200 text-purple-700 hover:from-blue-100 hover:to-purple-100 hover:border-purple-300 hover:shadow-lg hover:shadow-purple-200/50 font-medium rounded-xl transition-all duration-300"
            >
              <Edit3 className="w-3.5 h-3.5 mr-2" />
              Edit
            </Button>
          </Link>
          <Button 
            variant="ghost" 
            size="sm"
            onClick={() => onDelete(entry.id)} 
            className="text-red-500 hover:text-red-600 hover:bg-red-50 rounded-xl transition-all duration-300"
          >
            <Trash2 className="w-4 h-4" />
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}
