"use client"

import {
  Bar,
  BarChart,
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  XAxis,
  YAxis,
  Legend,
  LineChart,
  Line,
  AreaChart,
  Area,
} from "recharts"
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart"

interface ChartData {
  sentimentCounts: Record<string, number>
}

interface ReviewChartProps {
  data: ChartData
  type: "bar" | "pie" | "line" | "area"
}

const SENTIMENT_COLORS = {
  "Very Positive": "hsl(142, 76%, 36%)", // Rich green
  Positive: "hsl(142, 69%, 58%)", // Light green
  Neutral: "hsl(213, 27%, 84%)", // Soft blue-gray
  Negative: "hsl(25, 95%, 53%)", // Warm orange
  "Very Negative": "hsl(0, 84%, 60%)", // Rich red
}

const GRADIENT_COLORS = {
  "Very Positive": ["hsl(142, 76%, 36%)", "hsl(142, 69%, 58%)"],
  Positive: ["hsl(142, 69%, 58%)", "hsl(142, 62%, 70%)"],
  Neutral: ["hsl(213, 27%, 84%)", "hsl(213, 20%, 90%)"],
  Negative: ["hsl(25, 95%, 53%)", "hsl(25, 85%, 65%)"],
  "Very Negative": ["hsl(0, 84%, 60%)", "hsl(0, 74%, 72%)"],
}

export function ReviewChart({ data, type }: ReviewChartProps) {
  const chartData = Object.entries(data.sentimentCounts)
    .filter(([_, count]) => count > 0)
    .map(([sentiment, count]) => ({
      sentiment,
      count,
      fill: SENTIMENT_COLORS[sentiment as keyof typeof SENTIMENT_COLORS] || "hsl(var(--muted))",
    }))

  if (chartData.length === 0) {
    return (
      <div className="flex items-center justify-center h-[400px] text-muted-foreground">
        <div className="text-center">
          <p className="text-lg font-medium mb-2">No Data Available</p>
          <p className="text-sm">Generate sentiment analysis to see the chart</p>
        </div>
      </div>
    )
  }

  const chartConfig = chartData.reduce(
    (config, item) => {
      config[item.sentiment] = {
        label: item.sentiment,
        color: item.fill,
      }
      return config
    },
    {} as Record<string, { label: string; color: string }>,
  )

  const renderGradients = () => (
    <defs>
      {Object.entries(GRADIENT_COLORS).map(([sentiment, [startColor, endColor]]) => (
        <linearGradient key={sentiment} id={`gradient-${sentiment.replace(/\s+/g, "-")}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={startColor} stopOpacity={0.8} />
          <stop offset="100%" stopColor={endColor} stopOpacity={0.6} />
        </linearGradient>
      ))}
    </defs>
  )

  if (type === "pie") {
    return (
      <ChartContainer config={chartConfig} className="h-[400px]">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            {renderGradients()}
            <Pie
              data={chartData}
              dataKey="count"
              nameKey="sentiment"
              cx="50%"
              cy="50%"
              outerRadius={120}
              innerRadius={40}
              paddingAngle={2}
              label={({ sentiment, count, percent }) => `${sentiment}: ${count} (${(percent * 100).toFixed(1)}%)`}
            >
              {chartData.map((entry, index) => (
                <Cell
                  key={`cell-${index}`}
                  fill={`url(#gradient-${entry.sentiment.replace(/\s+/g, "-")})`}
                  stroke={entry.fill}
                  strokeWidth={2}
                />
              ))}
            </Pie>
            <ChartTooltip content={<ChartTooltipContent />} />
            <Legend />
          </PieChart>
        </ResponsiveContainer>
      </ChartContainer>
    )
  }

  if (type === "line") {
    return (
      <ChartContainer config={chartConfig} className="h-[400px]">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={chartData} margin={{ top: 20, right: 30, left: 20, bottom: 80 }}>
            {renderGradients()}
            <XAxis
              dataKey="sentiment"
              tick={{ fontSize: 12 }}
              angle={-45}
              textAnchor="end"
              height={80}
              stroke="hsl(var(--muted-foreground))"
            />
            <YAxis stroke="hsl(var(--muted-foreground))" />
            <ChartTooltip content={<ChartTooltipContent />} />
            <Line
              type="monotone"
              dataKey="count"
              stroke="hsl(var(--primary))"
              strokeWidth={3}
              dot={{ fill: "hsl(var(--primary))", strokeWidth: 2, r: 6 }}
              activeDot={{ r: 8, stroke: "hsl(var(--primary))", strokeWidth: 2 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </ChartContainer>
    )
  }

  if (type === "area") {
    return (
      <ChartContainer config={chartConfig} className="h-[400px]">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={chartData} margin={{ top: 20, right: 30, left: 20, bottom: 80 }}>
            {renderGradients()}
            <XAxis
              dataKey="sentiment"
              tick={{ fontSize: 12 }}
              angle={-45}
              textAnchor="end"
              height={80}
              stroke="hsl(var(--muted-foreground))"
            />
            <YAxis stroke="hsl(var(--muted-foreground))" />
            <ChartTooltip content={<ChartTooltipContent />} />
            <Area
              type="monotone"
              dataKey="count"
              stroke="hsl(var(--primary))"
              strokeWidth={2}
              fill="url(#gradient-area)"
            />
            <defs>
              <linearGradient id="gradient-area" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="hsl(var(--primary))" stopOpacity={0.6} />
                <stop offset="100%" stopColor="hsl(var(--primary))" stopOpacity={0.1} />
              </linearGradient>
            </defs>
          </AreaChart>
        </ResponsiveContainer>
      </ChartContainer>
    )
  }

  return (
    <ChartContainer config={chartConfig} className="h-[400px]">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={chartData} margin={{ top: 20, right: 30, left: 20, bottom: 80 }}>
          {renderGradients()}
          <XAxis
            dataKey="sentiment"
            tick={{ fontSize: 12 }}
            angle={-45}
            textAnchor="end"
            height={80}
            stroke="hsl(var(--muted-foreground))"
          />
          <YAxis stroke="hsl(var(--muted-foreground))" />
          <ChartTooltip content={<ChartTooltipContent />} />
          <Bar dataKey="count" radius={[8, 8, 0, 0]}>
            {chartData.map((entry, index) => (
              <Cell
                key={`cell-${index}`}
                fill={`url(#gradient-${entry.sentiment.replace(/\s+/g, "-")})`}
                stroke={entry.fill}
                strokeWidth={1}
              />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </ChartContainer>
  )
}
