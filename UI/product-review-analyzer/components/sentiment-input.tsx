"use client"

import { useState, useEffect } from "react"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import { Brain, TrendingUp, TrendingDown, Minus } from "lucide-react"

interface SentimentInputProps {
  value: string
  onChange: (value: string) => void
  placeholder?: string
  className?: string
  onSentimentChange?: (sentiment: string, score: number) => void
}

function analyzeSentimentScore(text: string): { sentiment: string; score: number } {
  if (!text.trim()) return { sentiment: "neutral", score: 2.5 }

  const positiveWords = [
    "good",
    "great",
    "excellent",
    "amazing",
    "wonderful",
    "fantastic",
    "love",
    "perfect",
    "best",
    "awesome",
    "outstanding",
    "brilliant",
    "superb",
    "magnificent",
  ]
  const negativeWords = [
    "bad",
    "terrible",
    "awful",
    "horrible",
    "hate",
    "worst",
    "disappointing",
    "poor",
    "useless",
    "broken",
    "defective",
    "annoying",
    "frustrating",
    "pathetic",
  ]

  const words = text.toLowerCase().split(/\s+/)
  let positiveCount = 0
  let negativeCount = 0

  words.forEach((word) => {
    if (positiveWords.some((pw) => word.includes(pw))) positiveCount++
    if (negativeWords.some((nw) => word.includes(nw))) negativeCount++
  })

  const totalSentimentWords = positiveCount + negativeCount
  if (totalSentimentWords === 0) return { sentiment: "neutral", score: 2.5 }

  const positiveRatio = positiveCount / totalSentimentWords
  const score = 1 + positiveRatio * 3 // Scale from 1-4

  if (score >= 3.5) return { sentiment: "very-positive", score }
  if (score >= 2.8) return { sentiment: "positive", score }
  if (score >= 2.2) return { sentiment: "neutral", score }
  if (score >= 1.5) return { sentiment: "negative", score }
  return { sentiment: "very-negative", score }
}

function getSentimentStyles(sentiment: string) {
  switch (sentiment) {
    case "very-positive":
      return {
        border: "border-green-300",
        bg: "bg-green-50",
        text: "text-green-900",
        badge: "bg-green-100 text-green-800 border-green-200",
      }
    case "positive":
      return {
        border: "border-green-200",
        bg: "bg-green-25",
        text: "text-green-800",
        badge: "bg-green-50 text-green-700 border-green-150",
      }
    case "negative":
      return {
        border: "border-red-200",
        bg: "bg-red-25",
        text: "text-red-800",
        badge: "bg-red-50 text-red-700 border-red-150",
      }
    case "very-negative":
      return {
        border: "border-red-300",
        bg: "bg-red-50",
        text: "text-red-900",
        badge: "bg-red-100 text-red-800 border-red-200",
      }
    default:
      return {
        border: "border-blue-200",
        bg: "bg-blue-25",
        text: "text-blue-800",
        badge: "bg-blue-50 text-blue-700 border-blue-150",
      }
  }
}

function getSentimentIcon(sentiment: string) {
  switch (sentiment) {
    case "very-positive":
    case "positive":
      return <TrendingUp className="w-3 h-3" />
    case "negative":
    case "very-negative":
      return <TrendingDown className="w-3 h-3" />
    default:
      return <Minus className="w-3 h-3" />
  }
}

function getSentimentLabel(sentiment: string): string {
  switch (sentiment) {
    case "very-positive":
      return "Very Positive"
    case "positive":
      return "Positive"
    case "negative":
      return "Negative"
    case "very-negative":
      return "Very Negative"
    default:
      return "Neutral"
  }
}

export function SentimentInput({ value, onChange, placeholder, className, onSentimentChange }: SentimentInputProps) {
  const [sentiment, setSentiment] = useState("neutral")
  const [score, setScore] = useState(2.5)

  useEffect(() => {
    const result = analyzeSentimentScore(value)
    setSentiment(result.sentiment)
    setScore(result.score)
    onSentimentChange?.(result.sentiment, result.score)
  }, [value, onSentimentChange])

  const styles = getSentimentStyles(sentiment)

  return (
    <div className="space-y-2">
      <div className="relative">
        <Textarea
          placeholder={placeholder}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className={`min-h-[100px] transition-all duration-300 ${styles.border} ${styles.bg} ${styles.text} ${className}`}
        />
        {value.trim() && (
          <div className="absolute top-2 right-2">
            <Badge className={`${styles.badge} flex items-center space-x-1 text-xs`}>
              {getSentimentIcon(sentiment)}
              <span>{getSentimentLabel(sentiment)}</span>
              <span className="ml-1 font-mono">({score.toFixed(1)})</span>
            </Badge>
          </div>
        )}
      </div>
      {value.trim() && (
        <div className="flex items-center space-x-2 text-xs text-muted-foreground">
          <Brain className="w-3 h-3" />
          <span>
            Real-time sentiment: {getSentimentLabel(sentiment)} (Score: {score.toFixed(2)})
          </span>
        </div>
      )}
    </div>
  )
}
