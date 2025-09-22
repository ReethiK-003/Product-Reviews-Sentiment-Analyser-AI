import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { MessageSquare } from "lucide-react"

interface Review {
  id: string
  reviewText: string
  timestamp: string
  sentiment?: string
  sentimentScore?: number
}

interface ReviewListProps {
  reviews: Review[]
  loading: boolean
}

export function ReviewList({ reviews, loading }: ReviewListProps) {
  const getSentimentColor = (sentiment: string) => {
    switch (sentiment?.toLowerCase()) {
      case "positive":
        return "text-green-600 bg-green-50 border-green-200"
      case "negative":
        return "text-red-600 bg-red-50 border-red-200"
      case "neutral":
        return "text-blue-600 bg-blue-50 border-blue-200"
      default:
        return "text-gray-600 bg-gray-50 border-gray-200"
    }
  }

  const getSentimentDisplay = (sentiment: string, score?: number) => {
    const displayText = sentiment?.toLowerCase() || "analyzing..."
    const scoreText = score ? ` (${score.toFixed(2)})` : ""
    return displayText + scoreText
  }

  if (loading) {
    return (
      <div className="space-y-4">
        {[...Array(3)].map((_, i) => (
          <Card key={i} className="animate-pulse">
            <CardContent className="p-4">
              <div className="flex items-start space-x-3">
                <div className="flex-1 space-y-2">
                  <div className="h-4 bg-muted rounded w-3/4" />
                  <div className="h-4 bg-muted rounded w-1/2" />
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    )
  }

  if (reviews.length === 0) {
    return (
      <Card className="border-dashed">
        <CardContent className="flex flex-col items-center justify-center py-12 text-center">
          <MessageSquare className="w-12 h-12 text-muted-foreground mb-4" />
          <h3 className="text-lg font-semibold text-muted-foreground mb-2">No Reviews Yet</h3>
          <p className="text-sm text-muted-foreground max-w-sm">
            Add your first product review above to start analyzing sentiment and building your dataset.
          </p>
        </CardContent>
      </Card>
    )
  }

  return (
    <div className="space-y-3 max-h-[500px] overflow-y-auto">
      {reviews.map((review) => (
        <Card key={review.id} className="transition-colors hover:bg-muted/50">
          <CardContent className="p-4">
            <div className="flex items-start justify-between space-x-3">
              <div className="flex-1 min-w-0">
                <p className="text-sm text-card-foreground leading-relaxed mb-3">{review.reviewText}</p>
                <div className="flex items-center justify-between">
                  {review.timestamp && (
                    <Badge variant="secondary" className="text-xs">
                      {new Date(review.timestamp).toLocaleDateString()}
                    </Badge>
                  )}
                  <Badge
                    className={`text-xs font-medium border ${getSentimentColor(review.sentiment || "neutral")}`}
                    variant="outline"
                  >
                    {getSentimentDisplay(review.sentiment || "neutral", review.sentimentScore)}
                  </Badge>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
