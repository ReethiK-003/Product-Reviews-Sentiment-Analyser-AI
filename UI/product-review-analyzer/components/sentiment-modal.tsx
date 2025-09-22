import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Brain, TrendingUp, TrendingDown, Minus } from "lucide-react"

interface SentimentResult {
  reviewText: string
  score: number
}

interface SentimentData {
  analyzedReviews: SentimentResult[]
}

interface SentimentModalProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  data: SentimentData | null
}

function getSentimentLabel(score: number): string {
  if (score >= 3.5) return "Very Positive"
  if (score >= 2.5) return "Positive"
  if (score > 1.5) return "Neutral"
  if (score > 0.5) return "Negative"
  return "Very Negative"
}

function getSentimentColor(label: string): string {
  switch (label) {
    case "Very Positive":
    case "Positive":
      return "bg-green-100 text-green-800 border-green-200"
    case "Negative":
    case "Very Negative":
      return "bg-red-100 text-red-800 border-red-200"
    default:
      return "bg-blue-100 text-blue-800 border-blue-200"
  }
}

function getSentimentIcon(label: string) {
  switch (label) {
    case "Very Positive":
    case "Positive":
      return <TrendingUp className="w-4 h-4" />
    case "Negative":
    case "Very Negative":
      return <TrendingDown className="w-4 h-4" />
    default:
      return <Minus className="w-4 h-4" />
  }
}

export function SentimentModal({ open, onOpenChange, data }: SentimentModalProps) {
  if (!data || !data.analyzedReviews || data.analyzedReviews.length === 0) {
    return (
      <Dialog open={open} onOpenChange={onOpenChange}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle className="flex items-center space-x-2">
              <Brain className="w-5 h-5" />
              <span>Sentiment Analysis Results</span>
            </DialogTitle>
            <DialogDescription>No reviews were analyzed. Please select reviews and try again.</DialogDescription>
          </DialogHeader>
        </DialogContent>
      </Dialog>
    )
  }

  const analyzedReviews = data.analyzedReviews
  const totalScore = analyzedReviews.reduce((sum, review) => sum + review.score, 0)
  const averageScore = totalScore / analyzedReviews.length
  const overallSentiment = getSentimentLabel(averageScore)

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-4xl max-h-[80vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center space-x-2">
            <Brain className="w-5 h-5" />
            <span>Sentiment Analysis Results</span>
          </DialogTitle>
          <DialogDescription>Detailed sentiment analysis powered by Stanford CoreNLP</DialogDescription>
        </DialogHeader>

        <div className="space-y-6">
          {/* Overall Summary */}
          <Card className="border-2 border-secondary/20 bg-secondary/5">
            <CardContent className="pt-6">
              <div className="text-center space-y-4">
                <div className="flex items-center justify-center space-x-2">
                  {getSentimentIcon(overallSentiment)}
                  <h3 className="text-2xl font-bold text-primary">Overall Sentiment: {overallSentiment}</h3>
                </div>
                <div className="grid grid-cols-2 gap-4 max-w-md mx-auto">
                  <div className="text-center">
                    <div className="text-3xl font-bold text-secondary">{averageScore.toFixed(2)}</div>
                    <div className="text-sm text-muted-foreground">Average Score</div>
                  </div>
                  <div className="text-center">
                    <div className="text-3xl font-bold text-secondary">{analyzedReviews.length}</div>
                    <div className="text-sm text-muted-foreground">Reviews Analyzed</div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Individual Results */}
          <div className="space-y-4">
            <h4 className="text-lg font-semibold text-primary">Individual Review Analysis</h4>
            <div className="grid gap-4 max-h-[400px] overflow-y-auto">
              {analyzedReviews.map((review, index) => {
                const sentimentLabel = getSentimentLabel(review.score)
                const colorClass = getSentimentColor(sentimentLabel)

                return (
                  <Card key={index} className="transition-colors hover:bg-muted/50">
                    <CardContent className="pt-4">
                      <div className="space-y-3">
                        <p className="text-sm text-card-foreground leading-relaxed">{review.reviewText}</p>
                        <div className="flex items-center justify-between">
                          <Badge className={`${colorClass} flex items-center space-x-1`}>
                            {getSentimentIcon(sentimentLabel)}
                            <span>{sentimentLabel}</span>
                          </Badge>
                          <div className="text-sm font-medium text-muted-foreground">
                            Score: <span className="text-primary">{review.score.toFixed(2)}</span>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                )
              })}
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}
