"use client"

import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, Legend } from "recharts"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { useState } from "react"
import { Button } from "@/components/ui/button"
import { BarChart3, PieChart as PieChartIcon } from "lucide-react"

interface MoodChartProps {
  data: Record<string, number>
}

const emotionColors: Record<string, string> = {
  happy: "#FFD89C",
  sad: "#A7C7E7",
  calm: "#B5E7D5",
  anxious: "#E6B8C5",
  angry: "#F0B8B8",
  neutral: "#D4D9DD",
  excited: "#FAC898",
  grateful: "#C9E4CA",
}

const emotionEmojis: Record<string, string> = {
  happy: "😊",
  sad: "😢",
  calm: "😌",
  anxious: "😰",
  angry: "😠",
  neutral: "😐",
  excited: "🤩",
  grateful: "🙏",
}

export default function MoodChart({ data }: MoodChartProps) {
  const [chartType, setChartType] = useState<"bar" | "pie">("bar")

  const chartData = Object.entries(data)
    .filter(([_, count]) => count > 0)
    .map(([emotion, count]) => ({
      name: `${emotionEmojis[emotion] || ""} ${emotion.charAt(0).toUpperCase() + emotion.slice(1)}`,
      value: count,
      emotion,
    }))

  return (
    <Card className="border-[#E2E8F0] shadow-lg bg-white overflow-hidden">
      <CardHeader className="border-b border-[#F5F7F8] bg-gradient-to-br from-white to-[#F5F7F8]">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div>
            <CardTitle className="text-xl text-mindmate-text flex items-center gap-2">
              📊 Emotion Distribution
            </CardTitle>
            <p className="text-sm text-[#6B7280] mt-1">
              Visualize your emotional journey
            </p>
          </div>
          <div className="flex gap-2">
            <Button
              size="sm"
              variant={chartType === "bar" ? "default" : "outline"}
              onClick={() => setChartType("bar")}
              className={`flex items-center gap-1.5 ${
                chartType === "bar"
                  ? "bg-mindmate-primary hover:bg-[#7A96A3] text-white"
                  : "border-[#E2E8F0] text-[#6B7280] hover:bg-mindmate-background"
              }`}
            >
              <BarChart3 className="w-3.5 h-3.5" />
              Bar
            </Button>
            <Button
              size="sm"
              variant={chartType === "pie" ? "default" : "outline"}
              onClick={() => setChartType("pie")}
              className={`flex items-center gap-1.5 ${
                chartType === "pie"
                  ? "bg-mindmate-primary hover:bg-[#7A96A3] text-white"
                  : "border-[#E2E8F0] text-[#6B7280] hover:bg-mindmate-background"
              }`}
            >
              <PieChartIcon className="w-3.5 h-3.5" />
              Pie
            </Button>
          </div>
        </div>
      </CardHeader>
      <CardContent className="pt-6">
        {chartData.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-12 text-[#6B7280]">
            <span className="text-4xl mb-3">📝</span>
            <p>No emotion data available yet</p>
          </div>
        ) : chartType === "bar" ? (
          <ResponsiveContainer width="100%" height={350}>
            <BarChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" vertical={false} />
              <XAxis 
                dataKey="name" 
                stroke="#9DB2BF" 
                tick={{ fill: "#6B7280", fontSize: 12 }}
                tickLine={false}
              />
              <YAxis 
                stroke="#9DB2BF" 
                tick={{ fill: "#6B7280", fontSize: 12 }}
                tickLine={false}
                axisLine={false}
              />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: "white", 
                  border: "1px solid #E2E8F0",
                  borderRadius: "12px",
                  boxShadow: "0 4px 12px rgba(0,0,0,0.1)"
                }}
                cursor={{ fill: "#F5F7F8" }}
              />
              <Bar 
                dataKey="value" 
                radius={[12, 12, 0, 0]}
                fill="url(#colorGradient)"
              >
                {chartData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={emotionColors[entry.emotion]} />
                ))}
              </Bar>
              <defs>
                <linearGradient id="colorGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#A7C7E7" stopOpacity={0.8} />
                  <stop offset="100%" stopColor="#9DB2BF" stopOpacity={0.6} />
                </linearGradient>
              </defs>
            </BarChart>
          </ResponsiveContainer>
        ) : (
          <ResponsiveContainer width="100%" height={350}>
            <PieChart>
              <Pie
                data={chartData}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, percent }) => `${name.split(" ")[1]}: ${(percent * 100).toFixed(0)}%`}
                outerRadius={100}
                fill="#8884d8"
                dataKey="value"
                stroke="#fff"
                strokeWidth={2}
              >
                {chartData.map((entry) => (
                  <Cell key={entry.emotion} fill={emotionColors[entry.emotion]} />
                ))}
              </Pie>
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: "white", 
                  border: "1px solid #E2E8F0",
                  borderRadius: "12px",
                  boxShadow: "0 4px 12px rgba(0,0,0,0.1)"
                }}
              />
              <Legend 
                verticalAlign="bottom" 
                height={36}
                iconType="circle"
                formatter={(value) => <span className="text-sm text-[#6B7280]">{value}</span>}
              />
            </PieChart>
          </ResponsiveContainer>
        )}
      </CardContent>
    </Card>
  )
}
