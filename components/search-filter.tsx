"use client"

import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Button } from "@/components/ui/button"
import type { EmotionType } from "@/lib/types"

interface SearchFilterProps {
  onSearch: (query: string) => void
  onEmotionFilter: (emotion: EmotionType | "all") => void
  onDateFilter: (dateRange: "all" | "week" | "month" | "year") => void
  onReset: () => void
}

const emotions: { value: EmotionType | "all"; label: string }[] = [
  { value: "all", label: "All Emotions" },
  { value: "happy", label: "Happy" },
  { value: "sad", label: "Sad" },
  { value: "calm", label: "Calm" },
  { value: "angry", label: "Angry" },
  { value: "neutral", label: "Neutral" },
  { value: "excited", label: "Excited" },
]

export default function SearchFilter({ onSearch, onEmotionFilter, onDateFilter, onReset }: SearchFilterProps) {
  return (
    <div className="bg-white/80 backdrop-blur-sm rounded-2xl border border-gray-100 p-6 shadow-md shadow-purple-50">
      <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center gap-2">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-purple-600" viewBox="0 0 20 20" fill="currentColor">
          <path fillRule="evenodd" d="M8 4a4 4 0 100 8 4 4 0 000-8zM2 8a6 6 0 1110.89 3.476l4.817 4.817a1 1 0 01-1.414 1.414l-4.816-4.816A6 6 0 012 8z" clipRule="evenodd" />
        </svg>
        Filter & Search
      </h3>
      
      <div className="space-y-6">
        <div className="relative">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <svg className="h-5 w-5 text-gray-400" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M8 4a4 4 0 100 8 4 4 0 000-8zM2 8a6 6 0 1110.89 3.476l4.817 4.817a1 1 0 01-1.414 1.414l-4.816-4.816A6 6 0 012 8z" clipRule="evenodd" />
            </svg>
          </div>
          <Input
            type="text"
            placeholder="Search entries..."
            onChange={(e) => onSearch(e.target.value)}
            className="w-full pl-10 py-2 text-base border-gray-200 rounded-xl focus-visible:ring-2 focus-visible:ring-purple-500"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div className="space-y-2">
            <label className="block text-sm font-medium text-gray-700">Emotion</label>
            <Select 
              defaultValue="all" 
              onValueChange={(value) => onEmotionFilter(value as EmotionType | "all")}
            >
              <SelectTrigger className="w-full h-11 border-gray-200 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent">
                <SelectValue placeholder="Select emotion" />
              </SelectTrigger>
              <SelectContent className="rounded-xl border border-gray-100 shadow-lg">
                {emotions.map((e) => (
                  <SelectItem 
                    key={e.value} 
                    value={e.value}
                    className="flex items-center gap-2 px-4 py-2 bg-purple-50 hover:bg-purple-100 focus:bg-purple-100 cursor-pointer"
                  >
                    {e.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <label className="block text-sm font-medium text-gray-700">Date Range</label>
            <Select 
              defaultValue="all" 
              onValueChange={(value) => onDateFilter(value as "all" | "week" | "month" | "year")}
            >
              <SelectTrigger className="w-full h-11 border-gray-200 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent">
                <SelectValue placeholder="Select date range" />
              </SelectTrigger>
              <SelectContent className="rounded-xl border border-gray-100 shadow-lg">
                <SelectItem 
                  value="all" 
                  className="flex items-center gap-2 px-4 py-2 bg-purple-50 hover:bg-purple-100 cursor-pointer"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-gray-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                  All Time
                </SelectItem>
                <SelectItem 
                  value="week" 
                  className="flex items-center gap-2 px-4 py-2 bg-purple-50 hover:bg-purple-100 focus:bg-purple-100 cursor-pointer"
                >
                  This Week
                </SelectItem>
                <SelectItem 
                  value="month" 
                  className="flex items-center gap-2 px-4 py-2 bg-purple-50 hover:bg-purple-100 focus:bg-purple-100 cursor-pointer"
                >
                  This Month
                </SelectItem>
                <SelectItem 
                  value="year" 
                  className="flex items-center gap-2 px-4 py-2 bg-purple-50 hover:bg-purple-100 focus:bg-purple-100 cursor-pointer"
                >
                  This Year
                </SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        <Button 
          variant="outline" 
          onClick={onReset} 
          className="w-full h-11 border-gray-300 text-gray-600 hover:bg-gray-50 hover:text-gray-800 transition-colors mt-2"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
          </svg>
          Reset Filters
        </Button>
      </div>
    </div>
  )
}

