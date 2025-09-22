"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import {
  ArrowLeft,
  BarChart3,
  PieChart,
  TrendingUp,
  MessageSquare,
  Brain,
  Trash2,
  Plus,
  ChevronLeft,
  ChevronRight,
  LineChart,
  AreaChart,
} from "lucide-react"
import { ReviewChart } from "@/components/review-chart"
import { ReviewList } from "@/components/review-list"
import { SentimentInput } from "@/components/sentiment-input"

interface Review {
  id: string
  reviewText: string
  timestamp: string
  sentiment?: string
  sentimentScore?: number
}

interface PageData {
  content: Review[]
  number: number
  totalPages: number
  totalElements: number
}

interface SentimentResult {
  reviewText: string
  score: number
}

interface SentimentData {
  analyzedReviews: SentimentResult[]
}

interface ChartData {
  sentimentCounts: Record<string, number>
}

export function ReviewDashboard({ onBack }: { onBack: () => void }) {
  const [reviews, setReviews] = useState<Review[]>([])
  const [currentPage, setCurrentPage] = useState(1)
  const [totalPages, setTotalPages] = useState(1)
  const [totalElements, setTotalElements] = useState(0)
  const [newReviewText, setNewReviewText] = useState("")
  const [currentSentiment, setCurrentSentiment] = useState("neutral")
  const [currentScore, setCurrentScore] = useState(2.5)
  const [chartData, setChartData] = useState<ChartData | null>(null)
  const [chartType, setChartType] = useState<"bar" | "pie" | "line" | "area">("bar")
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const REVIEWS_API = "http://localhost:8080/api/v1/reviews"
  const pageSize = 10

  useEffect(() => {
    fetchReviews()
  }, [currentPage])

  const fetchReviews = async () => {
    setLoading(true)
    setError(null)
    try {
      const response = await fetch(`${REVIEWS_API}/get-all-reviews?page=${currentPage}&size=${pageSize}`)
      if (!response.ok) throw new Error("Failed to fetch reviews")
      const pageData: PageData = await response.json()

      const reviewsWithSentiment = await Promise.all(
        pageData.content.map(async (review) => {
          try {
            const sentimentResponse = await fetch(`${REVIEWS_API}/get-score`, {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({ reviews: [review.reviewText] }),
            })

            if (sentimentResponse.ok) {
              const sentimentData = await sentimentResponse.json()
              const analyzedReview = sentimentData.analyzedReviews?.[0]
              if (analyzedReview) {
                const score = analyzedReview.score
                let sentiment = "neutral"
                if (score > 2) sentiment = "positive"
                else if (score < 2) sentiment = "negative"

                return {
                  ...review,
                  sentiment,
                  sentimentScore: score,
                }
              }
            }
          } catch (error) {
            console.error("Error analyzing sentiment for review:", error)
          }
          return { ...review, sentiment: "neutral", sentimentScore: 2 }
        }),
      )

      setReviews(reviewsWithSentiment)
      setTotalPages(pageData.totalPages)
      setTotalElements(pageData.totalElements)
    } catch (error) {
      setError("Could not load reviews. Please check if the API server is running.")
      console.error("Error fetching reviews:", error)
    } finally {
      setLoading(false)
    }
  }

  const createReview = async () => {
    if (!newReviewText.trim()) return

    setLoading(true)
    try {
      const response = await fetch(`${REVIEWS_API}/create-review`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ reviewText: newReviewText.trim() }),
      })
      if (!response.ok) throw new Error("Failed to create review")
      setNewReviewText("")
      setCurrentPage(1)
      await fetchReviews()
    } catch (error) {
      setError("Failed to create review")
      console.error("Error creating review:", error)
    } finally {
      setLoading(false)
    }
  }

  const clearReviews = async () => {
    setLoading(true)
    try {
      const response = await fetch(`${REVIEWS_API}/clear-reviews`, { method: "POST" })
      if (!response.ok) throw new Error("Failed to clear reviews")
      setCurrentPage(1)
      await fetchReviews()
    } catch (error) {
      setError("Failed to clear reviews")
      console.error("Error clearing reviews:", error)
    } finally {
      setLoading(false)
    }
  }

  const generateChart = async () => {
    if (reviews.length === 0) {
      setError("No reviews available for analysis")
      return
    }

    setLoading(true)
    try {
      const reviewTexts = reviews.map((review) => review.reviewText)
      const response = await fetch(`${REVIEWS_API}/graphical`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ reviews: reviewTexts }),
      })
      if (!response.ok) throw new Error("Failed to generate chart data")
      const data: ChartData = await response.json()
      setChartData(data)
    } catch (error) {
      setError("Failed to generate chart")
      console.error("Error generating chart:", error)
    } finally {
      setLoading(false)
    }
  }

  const handlePageChange = (newPage: number) => {
    if (newPage >= 1 && newPage <= totalPages) {
      setCurrentPage(newPage)
    }
  }

  const handleSentimentChange = (sentiment: string, score: number) => {
    setCurrentSentiment(sentiment)
    setCurrentScore(score)
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b bg-card">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <Button variant="ghost" size="sm" onClick={onBack}>
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Home
            </Button>
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-secondary rounded-lg flex items-center justify-center">
                <Brain className="w-5 h-5 text-secondary-foreground" />
              </div>
              <span className="text-xl font-bold text-primary">ReviewSense Dashboard</span>
            </div>
          </div>
          <Badge variant="secondary">{totalElements} Total Reviews</Badge>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8 space-y-8">
        {/* Error Display */}
        {error && (
          <Card className="border-destructive bg-destructive/5">
            <CardContent className="pt-6">
              <p className="text-destructive">{error}</p>
              <Button variant="outline" size="sm" className="mt-2 bg-transparent" onClick={() => setError(null)}>
                Dismiss
              </Button>
            </CardContent>
          </Card>
        )}

        {/* Add New Review */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Plus className="w-5 h-5" />
              <span>Add New Review</span>
            </CardTitle>
            <CardDescription>
              Enter a product review to analyze its sentiment and add it to your dataset
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <SentimentInput
              placeholder="Enter your product review here..."
              value={newReviewText}
              onChange={setNewReviewText}
              onSentimentChange={handleSentimentChange}
            />
            <div className="flex items-center justify-between">
              <Button
                onClick={createReview}
                disabled={!newReviewText.trim() || loading}
                className="bg-secondary hover:bg-secondary/90"
              >
                <Plus className="w-4 h-4 mr-2" />
                Add Review
              </Button>
              {newReviewText.trim() && (
                <div className="text-sm text-muted-foreground">
                  Predicted sentiment: <span className="font-medium">{currentSentiment.replace("-", " ")}</span> (
                  {currentScore.toFixed(2)})
                </div>
              )}
            </div>
          </CardContent>
        </Card>

        {/* Reviews Management */}
        <div className="grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-6">
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle className="flex items-center space-x-2">
                      <MessageSquare className="w-5 h-5" />
                      <span>Review Collection</span>
                    </CardTitle>
                    <CardDescription>Reviews with real-time sentiment analysis and color-coded display</CardDescription>
                  </div>
                  <Button variant="destructive" size="sm" onClick={clearReviews} disabled={loading}>
                    <Trash2 className="w-4 h-4 mr-2" />
                    Clear All
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                <ReviewList reviews={reviews} loading={loading} />

                {/* Pagination */}
                {totalPages > 1 && (
                  <div className="flex items-center justify-between mt-6 pt-6 border-t">
                    <div className="text-sm text-muted-foreground">
                      Page {currentPage} of {totalPages} ({totalElements} total reviews)
                    </div>
                    <div className="flex items-center space-x-2">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => handlePageChange(currentPage - 1)}
                        disabled={currentPage === 1 || loading}
                      >
                        <ChevronLeft className="w-4 h-4" />
                        Previous
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => handlePageChange(currentPage + 1)}
                        disabled={currentPage === totalPages || loading}
                      >
                        Next
                        <ChevronRight className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>

          <div className="space-y-6">
            {/* Chart Generation */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <TrendingUp className="w-5 h-5" />
                  <span>Data Visualization</span>
                </CardTitle>
                <CardDescription>Generate charts from your review data</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <Select
                  value={chartType}
                  onValueChange={(value: "bar" | "pie" | "line" | "area") => setChartType(value)}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="bar">
                      <div className="flex items-center space-x-2">
                        <BarChart3 className="w-4 h-4" />
                        <span>Bar Chart</span>
                      </div>
                    </SelectItem>
                    <SelectItem value="pie">
                      <div className="flex items-center space-x-2">
                        <PieChart className="w-4 h-4" />
                        <span>Pie Chart</span>
                      </div>
                    </SelectItem>
                    <SelectItem value="line">
                      <div className="flex items-center space-x-2">
                        <LineChart className="w-4 h-4" />
                        <span>Line Chart</span>
                      </div>
                    </SelectItem>
                    <SelectItem value="area">
                      <div className="flex items-center space-x-2">
                        <AreaChart className="w-4 h-4" />
                        <span>Area Chart</span>
                      </div>
                    </SelectItem>
                  </SelectContent>
                </Select>
                <Button onClick={generateChart} disabled={reviews.length === 0 || loading} className="w-full">
                  <TrendingUp className="w-4 h-4 mr-2" />
                  Generate Chart
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Chart Display */}
        {chartData && (
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                {chartType === "bar" && <BarChart3 className="w-5 h-5" />}
                {chartType === "pie" && <PieChart className="w-5 h-5" />}
                {chartType === "line" && <LineChart className="w-5 h-5" />}
                {chartType === "area" && <AreaChart className="w-5 h-5" />}
                <span>Sentiment Distribution - {chartType.charAt(0).toUpperCase() + chartType.slice(1)} Chart</span>
              </CardTitle>
              <CardDescription>Visual representation of sentiment analysis across all reviews</CardDescription>
            </CardHeader>
            <CardContent>
              <ReviewChart data={chartData} type={chartType} />
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  )
}
