"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { ChartContainer, ChartTooltip, ChartTooltipContent, type ChartConfig } from "@/components/ui/chart"
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Line,
  Pie,
  PieChart,
  ResponsiveContainer,
  XAxis,
  YAxis,
} from "recharts"
import { TrendingUp, Utensils, Truck, Users, Package } from "lucide-react"

const weeklyRescue = [
  { week: "Jul 1", pounds: 4200, meals: 1280, pickups: 18 },
  { week: "Jul 8", pounds: 4680, meals: 1410, pickups: 21 },
  { week: "Jul 15", pounds: 5050, meals: 1560, pickups: 23 },
  { week: "Jul 22", pounds: 4860, meals: 1505, pickups: 20 },
  { week: "Jul 29", pounds: 5325, meals: 1680, pickups: 24 },
  { week: "Aug 5", pounds: 5580, meals: 1740, pickups: 26 },
]

const mealTypes = [
  { type: "Prepared Meals", value: 640 },
  { type: "Fresh Produce", value: 520 },
  { type: "Pantry Staples", value: 310 },
  { type: "Bakery & Desserts", value: 210 },
]

const donationSourceConfig = {
  restaurants: { label: "Restaurants", color: "hsl(var(--chart-1))" },
  grocery: { label: "Grocery & Markets", color: "hsl(var(--chart-2))" },
  caterers: { label: "Caterers", color: "hsl(var(--chart-3))" },
  cafes: { label: "Corporate Cafes", color: "hsl(var(--chart-4))" },
} satisfies ChartConfig

const donationSources = [
  { key: "restaurants", name: "Restaurants", value: 52 },
  { key: "grocery", name: "Grocery & Markets", value: 28 },
  { key: "caterers", name: "Caterers", value: 12 },
  { key: "cafes", name: "Corporate Cafes", value: 8 },
]

const topPartners = [
  { name: "Giuseppe's Italian", donations: 14, pounds: 860, trend: "+12%" },
  { name: "Fresh & Greens Market", donations: 12, pounds: 940, trend: "+6%" },
  { name: "Sunset Bistro", donations: 9, pounds: 540, trend: "+4%" },
  { name: "The Golden Dragon", donations: 8, pounds: 610, trend: "+9%" },
]

const upcomingPickups = [
  { restaurant: "Sunset Bistro", day: "Tomorrow", window: "1:00 - 3:00 PM" },
  { restaurant: "Fresh & Greens Market", day: "Thu, Aug 7", window: "9:00 - 11:00 AM" },
  { restaurant: "Downtown Corporate Cafe", day: "Fri, Aug 8", window: "2:30 - 4:00 PM" },
]

const chartConfig = {
  pounds: {
    label: "Pounds Rescued",
    color: "var(--color-chart-1)",
  },
  meals: {
    label: "Meals Served",
    color: "var(--color-chart-2)",
  },
  pickups: {
    label: "Pickups",
    color: "var(--color-chart-3)",
  },
  value: {
    label: "Value",
    color: "var(--color-chart-4)",
  },
}

export default function AnalyticsContent() {
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Meals served (30d)</CardTitle>
            <Utensils className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">6,175</div>
            <p className="text-xs text-muted-foreground flex items-center gap-1">
              <TrendingUp className="h-3 w-3 text-chart-2" />
              +8.4% vs last month
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Pounds rescued</CardTitle>
            <Package className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">28,695 lbs</div>
            <p className="text-xs text-muted-foreground flex items-center gap-1">
              <TrendingUp className="h-3 w-3 text-chart-2" />
              +11.2% vs avg
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Active restaurant partners</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">37</div>
            <p className="text-xs text-muted-foreground flex items-center gap-1">
              <TrendingUp className="h-3 w-3 text-chart-2" />
              5 new this quarter
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Weekly pickups</CardTitle>
            <Truck className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">26</div>
            <p className="text-xs text-muted-foreground flex items-center gap-1">
              <TrendingUp className="h-3 w-3 text-chart-2" />
              +3 scheduled this week
            </p>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Rescue impact</CardTitle>
            <CardDescription>Weekly pounds rescued and meals created</CardDescription>
          </CardHeader>
          <CardContent className="h-[320px]">
            <ChartContainer config={chartConfig} className="h-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={weeklyRescue}>
                  <CartesianGrid strokeDasharray="3 3" className="stroke-border" />
                  <XAxis dataKey="week" className="text-muted-foreground" />
                  <YAxis yAxisId="left" className="text-muted-foreground" />
                  <YAxis yAxisId="right" orientation="right" className="text-muted-foreground" />
                  <ChartTooltip content={<ChartTooltipContent />} />
                  <Area
                    yAxisId="left"
                    type="monotone"
                    dataKey="pounds"
                    stroke="var(--color-chart-1)"
                    fill="var(--color-chart-1)"
                    fillOpacity={0.25}
                    name="Pounds Rescued"
                  />
                  <Line
                    yAxisId="right"
                    type="monotone"
                    dataKey="meals"
                    stroke="var(--color-chart-2)"
                    strokeWidth={2}
                    dot={{ r: 3, fill: "var(--color-chart-2)" }}
                    name="Meals Served"
                  />
                </AreaChart>
              </ResponsiveContainer>
            </ChartContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Donation sources</CardTitle>
            <CardDescription>Share of active partners this quarter</CardDescription>
          </CardHeader>
          <CardContent className="flex flex-col gap-4">
            <ChartContainer config={donationSourceConfig} className="h-[220px]">
              <PieChart>
                <Pie data={donationSources} dataKey="value" nameKey="name" outerRadius={90} innerRadius={55} paddingAngle={2}>
                  {donationSources.map((item) => (
                    <Cell key={item.key} fill={`var(--color-${item.key})`} stroke="transparent" />
                  ))}
                </Pie>
                <ChartTooltip
                  content={
                    <ChartTooltipContent
                      nameKey="name"
                      formatter={(value) => `${value}% of partners`}
                      labelFormatter={(label) => label}
                    />
                  }
                />
              </PieChart>
            </ChartContainer>
            <div className="space-y-2">
              {donationSources.map((source) => (
                <div key={source.key} className="flex items-center justify-between text-sm">
                  <div className="flex items-center gap-2">
                    <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: `var(--color-${source.key})` }} />
                    <span>{source.name}</span>
                  </div>
                  <span className="text-muted-foreground">{source.value}%</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Meal type mix</CardTitle>
            <CardDescription>Portions prepared from each donation category (last 14 days)</CardDescription>
          </CardHeader>
          <CardContent className="h-[300px]">
            <ChartContainer config={chartConfig} className="h-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={mealTypes}>
                  <CartesianGrid strokeDasharray="3 3" className="stroke-border" />
                  <XAxis dataKey="type" className="text-muted-foreground text-xs" />
                  <YAxis className="text-muted-foreground" />
                  <ChartTooltip content={<ChartTooltipContent />} />
                  <Bar dataKey="value" radius={[4, 4, 0, 0]} fill="var(--color-chart-3)" name="Trays prepared" />
                </BarChart>
              </ResponsiveContainer>
            </ChartContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Upcoming pickups</CardTitle>
            <CardDescription>Coordinated windows for the next 3 days</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {upcomingPickups.map((pickup) => (
              <div key={pickup.restaurant} className="rounded-xl border border-border p-3">
                <p className="text-sm font-semibold text-foreground">{pickup.restaurant}</p>
                <p className="text-xs text-muted-foreground">{pickup.day}</p>
                <p className="text-sm text-foreground mt-1">{pickup.window}</p>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Top restaurant partners</CardTitle>
          <CardDescription>Based on confirmed donations in the last 30 days</CardDescription>
        </CardHeader>
        <CardContent className="space-y-3">
          <div className="grid grid-cols-4 text-xs uppercase text-muted-foreground">
            <span>Restaurant</span>
            <span className="text-right">Pickups</span>
            <span className="text-right">Pounds</span>
            <span className="text-right">30d trend</span>
          </div>
          {topPartners.map((partner) => (
            <div key={partner.name} className="grid grid-cols-4 text-sm items-center">
              <span className="font-medium text-foreground">{partner.name}</span>
              <span className="text-right text-foreground">{partner.donations}</span>
              <span className="text-right text-foreground">{partner.pounds}</span>
              <span className="text-right text-chart-2">{partner.trend}</span>
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  )
}
