"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { BarChart3, Brain, TrendingUp, Users, Shield, Zap, ArrowRight, MessageSquare, PieChart } from "lucide-react"
import { ReviewDashboard } from "@/components/review-dashboard"

export function LandingPage() {
  const [showDashboard, setShowDashboard] = useState(false)

  if (showDashboard) {
    return <ReviewDashboard onBack={() => setShowDashboard(false)} />
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-muted/20 to-background">
      {/* Header */}
      <header className="border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-secondary rounded-lg flex items-center justify-center">
              <Brain className="w-5 h-5 text-secondary-foreground" />
            </div>
            <span className="text-xl font-bold text-primary">ReviewSense</span>
          </div>
          <Button onClick={() => setShowDashboard(true)} className="bg-secondary hover:bg-secondary/90">
            Launch Dashboard
            <ArrowRight className="w-4 h-4 ml-2" />
          </Button>
        </div>
      </header>

      {/* Hero Section */}
      <section className="py-20 px-4">
        <div className="container mx-auto text-center max-w-4xl">
          <Badge variant="secondary" className="mb-4">
            Powered by Advanced NLP & Stanford CoreNLP
          </Badge>
          <h1 className="text-5xl md:text-6xl font-bold text-primary mb-6 font-[var(--font-playfair)] text-balance">
            Transform Customer Reviews into
            <span className="text-secondary"> Actionable Insights</span>
          </h1>
          <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto text-pretty">
            Enterprise-grade sentiment analysis platform that processes thousands of product reviews in real-time,
            delivering precise sentiment classification and comprehensive analytics.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              size="lg"
              onClick={() => setShowDashboard(true)}
              className="bg-secondary hover:bg-secondary/90 text-lg px-8 py-6"
            >
              Start Analyzing Reviews
              <ArrowRight className="w-5 h-5 ml-2" />
            </Button>
            <Button size="lg" variant="outline" className="text-lg px-8 py-6 bg-transparent">
              View Demo
            </Button>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-16 px-4 bg-muted/30">
        <div className="container mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-primary mb-4 font-[var(--font-playfair)]">
              Advanced Analytics Capabilities
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Leverage cutting-edge natural language processing to understand customer sentiment at scale
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            <Card className="border-0 shadow-lg hover:shadow-xl transition-shadow">
              <CardHeader>
                <div className="w-12 h-12 bg-secondary/10 rounded-lg flex items-center justify-center mb-4">
                  <Brain className="w-6 h-6 text-secondary" />
                </div>
                <CardTitle>AI-Powered Sentiment Analysis</CardTitle>
                <CardDescription>
                  Stanford CoreNLP toolkit provides industry-leading accuracy in sentiment classification
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li>• 5-point sentiment scale (Very Negative to Very Positive)</li>
                  <li>• Real-time processing capabilities</li>
                  <li>• Multi-language support</li>
                </ul>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-lg hover:shadow-xl transition-shadow">
              <CardHeader>
                <div className="w-12 h-12 bg-secondary/10 rounded-lg flex items-center justify-center mb-4">
                  <BarChart3 className="w-6 h-6 text-secondary" />
                </div>
                <CardTitle>Interactive Data Visualization</CardTitle>
                <CardDescription>
                  Comprehensive charts and graphs for deep insights into review patterns
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li>• Dynamic bar and pie charts</li>
                  <li>• Trend analysis over time</li>
                  <li>• Exportable reports</li>
                </ul>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-lg hover:shadow-xl transition-shadow">
              <CardHeader>
                <div className="w-12 h-12 bg-secondary/10 rounded-lg flex items-center justify-center mb-4">
                  <Zap className="w-6 h-6 text-secondary" />
                </div>
                <CardTitle>High-Performance API</CardTitle>
                <CardDescription>RESTful API with Redis caching for lightning-fast response times</CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li>• Sub-second response times</li>
                  <li>• Scalable architecture</li>
                  <li>• Comprehensive API documentation</li>
                </ul>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-lg hover:shadow-xl transition-shadow">
              <CardHeader>
                <div className="w-12 h-12 bg-secondary/10 rounded-lg flex items-center justify-center mb-4">
                  <Users className="w-6 h-6 text-secondary" />
                </div>
                <CardTitle>Enterprise-Ready</CardTitle>
                <CardDescription>Built for teams and organizations that need reliable review analytics</CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li>• Role-based access control</li>
                  <li>• Audit trails and logging</li>
                  <li>• SSO integration support</li>
                </ul>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-lg hover:shadow-xl transition-shadow">
              <CardHeader>
                <div className="w-12 h-12 bg-secondary/10 rounded-lg flex items-center justify-center mb-4">
                  <Shield className="w-6 h-6 text-secondary" />
                </div>
                <CardTitle>Data Security & Privacy</CardTitle>
                <CardDescription>Enterprise-grade security with comprehensive data protection measures</CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li>• End-to-end encryption</li>
                  <li>• GDPR compliant</li>
                  <li>• Regular security audits</li>
                </ul>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-lg hover:shadow-xl transition-shadow">
              <CardHeader>
                <div className="w-12 h-12 bg-secondary/10 rounded-lg flex items-center justify-center mb-4">
                  <TrendingUp className="w-6 h-6 text-secondary" />
                </div>
                <CardTitle>Advanced Analytics</CardTitle>
                <CardDescription>Deep insights with trend analysis and predictive capabilities</CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li>• Historical trend analysis</li>
                  <li>• Sentiment forecasting</li>
                  <li>• Custom reporting dashboards</li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 px-4">
        <div className="container mx-auto">
          <div className="grid md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-4xl font-bold text-secondary mb-2">99.2%</div>
              <div className="text-muted-foreground">Sentiment Accuracy</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-secondary mb-2">10K+</div>
              <div className="text-muted-foreground">Reviews Processed Daily</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-secondary mb-2">Less than 100ms</div>
              <div className="text-muted-foreground">Average Response Time</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-secondary mb-2">500+</div>
              <div className="text-muted-foreground">Enterprise Customers</div>
            </div>
          </div>
        </div>
      </section>

      {/* Technology Stack */}
      <section className="py-16 px-4 bg-muted/30">
        <div className="container mx-auto text-center">
          <h2 className="text-3xl font-bold text-primary mb-8 font-[var(--font-playfair)]">
            Powered by Industry-Leading Technology
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            <Card className="border-0 shadow-lg">
              <CardHeader>
                <CardTitle className="flex items-center justify-center space-x-2">
                  <MessageSquare className="w-6 h-6 text-secondary" />
                  <span>Stanford CoreNLP</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  State-of-the-art natural language processing toolkit for accurate sentiment analysis
                </p>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-lg">
              <CardHeader>
                <CardTitle className="flex items-center justify-center space-x-2">
                  <Zap className="w-6 h-6 text-secondary" />
                  <span>Redis Cache</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  High-performance in-memory data structure store for lightning-fast data retrieval
                </p>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-lg">
              <CardHeader>
                <CardTitle className="flex items-center justify-center space-x-2">
                  <PieChart className="w-6 h-6 text-secondary" />
                  <span>REST API</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  Comprehensive RESTful API for seamless integration with existing systems
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4">
        <div className="container mx-auto text-center">
          <h2 className="text-4xl font-bold text-primary mb-6 font-[var(--font-playfair)]">
            Ready to Transform Your Review Analysis?
          </h2>
          <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
            Join hundreds of companies already using ReviewSense to make data-driven decisions based on customer
            feedback.
          </p>
          <Button
            size="lg"
            onClick={() => setShowDashboard(true)}
            className="bg-secondary hover:bg-secondary/90 text-lg px-8 py-6"
          >
            Get Started Today
            <ArrowRight className="w-5 h-5 ml-2" />
          </Button>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t bg-muted/30 py-8 px-4">
        <div className="container mx-auto text-center text-muted-foreground">
          <p>© 2025 ReviewSense. Advanced Product Review Analytics Platform.</p>
        </div>
      </footer>
    </div>
  )
}
