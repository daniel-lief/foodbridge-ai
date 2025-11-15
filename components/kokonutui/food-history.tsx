"use client"

import { useState } from "react"
import Layout from "./layout"
import { Calendar, Package, TrendingUp, Search, Filter, ChevronDown } from 'lucide-react'
import { cn } from "@/lib/utils"

interface FoodDonation {
  id: string
  restaurantName: string
  donationDate: string
  items: string[]
  quantity: string
  category: "prepared" | "ingredients" | "produce" | "packaged"
  weight?: string
  value?: string
  notes: string
}

const MOCK_DONATIONS: FoodDonation[] = [
  {
    id: "1",
    restaurantName: "Giuseppe's Italian",
    donationDate: "2024-11-14",
    items: ["Pasta", "Meatballs", "Fresh Vegetables"],
    quantity: "15 lbs",
    category: "prepared",
    weight: "15 lbs",
    value: "$85.00",
    notes: "Prepared meals ready to distribute",
  },
  {
    id: "2",
    restaurantName: "Fresh & Greens Market",
    donationDate: "2024-11-14",
    items: ["Lettuce", "Tomatoes", "Carrots", "Broccoli"],
    quantity: "25 lbs",
    category: "produce",
    weight: "25 lbs",
    value: "$65.00",
    notes: "Fresh produce from today's stock",
  },
  {
    id: "3",
    restaurantName: "The Golden Dragon",
    donationDate: "2024-11-13",
    items: ["Jasmine Rice", "Stir-fry Mix", "Spring Rolls"],
    quantity: "12 lbs",
    category: "prepared",
    weight: "12 lbs",
    value: "$78.50",
    notes: "Premium prepared Asian dishes",
  },
  {
    id: "4",
    restaurantName: "Sunset Bistro",
    donationDate: "2024-11-12",
    items: ["Olive Oil", "Flour", "Sugar"],
    quantity: "8 lbs",
    category: "ingredients",
    weight: "8 lbs",
    value: "$45.00",
    notes: "Bulk cooking ingredients",
  },
  {
    id: "5",
    restaurantName: "Fresh & Greens Market",
    donationDate: "2024-11-11",
    items: ["Apples", "Bananas", "Oranges"],
    quantity: "30 lbs",
    category: "produce",
    weight: "30 lbs",
    value: "$55.00",
    notes: "Seasonal fruit donation",
  },
  {
    id: "6",
    restaurantName: "Giuseppe's Italian",
    donationDate: "2024-11-08",
    items: ["Pasta Primavera", "Garlic Bread"],
    quantity: "10 lbs",
    category: "prepared",
    weight: "10 lbs",
    value: "$62.00",
    notes: "Leftover from catering event",
  },
]

export default function FoodHistory() {
  const [donations, setDonations] = useState<FoodDonation[]>(MOCK_DONATIONS)
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null)
  const [dateRange, setDateRange] = useState<"week" | "month" | "all">("month")
  const [showFilters, setShowFilters] = useState(false)

  const categories = ["prepared", "ingredients", "produce", "packaged"]

  const getCategoryColor = (category: string) => {
    switch (category) {
      case "prepared":
        return "bg-chart-1/20 text-chart-1"
      case "produce":
        return "bg-chart-2/20 text-chart-2"
      case "ingredients":
        return "bg-chart-3/20 text-chart-3"
      case "packaged":
        return "bg-chart-4/20 text-chart-4"
      default:
        return "bg-muted text-foreground"
    }
  }

  const getCategoryLabel = (category: string) => {
    return category.charAt(0).toUpperCase() + category.slice(1)
  }

  const filterDonations = () => {
    return donations.filter((donation) => {
      const matchesSearch =
        donation.restaurantName.toLowerCase().includes(searchQuery.toLowerCase()) ||
        donation.items.some((item) => item.toLowerCase().includes(searchQuery.toLowerCase()))
      const matchesCategory = !selectedCategory || donation.category === selectedCategory
      return matchesSearch && matchesCategory
    })
  }

  const filteredDonations = filterDonations()
  const totalValue = filteredDonations.reduce((sum, d) => sum + parseFloat(d.value?.replace("$", "") || "0"), 0)
  const totalWeight = filteredDonations.reduce((sum, d) => {
    const weight = parseFloat(d.weight?.replace(" lbs", "") || "0")
    return sum + weight
  }, 0)

  return (
    <Layout>
      <div className="space-y-6">
        {/* Header */}
        <div className="bg-card rounded-xl p-6 border border-border">
          <h1 className="text-3xl font-bold text-card-foreground mb-2">Food Donation History</h1>
          <p className="text-muted-foreground">Track all food received from restaurant partners</p>
        </div>

        {/* Summary Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-card rounded-lg p-4 border border-border">
            <div className="flex items-center justify-between mb-1">
              <p className="text-xs text-muted-foreground">Total Donations</p>
              <Package className="w-4 h-4 text-chart-1" />
            </div>
            <p className="text-2xl font-bold text-card-foreground">{filteredDonations.length}</p>
          </div>

          <div className="bg-card rounded-lg p-4 border border-border">
            <div className="flex items-center justify-between mb-1">
              <p className="text-xs text-muted-foreground">Total Weight</p>
              <TrendingUp className="w-4 h-4 text-chart-2" />
            </div>
            <p className="text-2xl font-bold text-card-foreground">{totalWeight.toFixed(1)} lbs</p>
          </div>

          <div className="bg-card rounded-lg p-4 border border-border">
            <div className="flex items-center justify-between mb-1">
              <p className="text-xs text-muted-foreground">Estimated Value</p>
              <TrendingUp className="w-4 h-4 text-chart-2" />
            </div>
            <p className="text-2xl font-bold text-card-foreground">${totalValue.toFixed(2)}</p>
          </div>
        </div>

        {/* Search and Filters */}
        <div className="space-y-4">
          <div className="bg-card rounded-xl p-4 border border-border">
            <div className="relative mb-4">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
              <input
                type="text"
                placeholder="Search by restaurant or food items..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className={cn(
                  "w-full pl-10 pr-4 py-2 rounded-lg",
                  "bg-background border border-border",
                  "text-foreground placeholder-muted-foreground",
                  "focus:outline-none focus:ring-2 focus:ring-primary text-sm"
                )}
              />
            </div>

            <button
              onClick={() => setShowFilters(!showFilters)}
              className={cn(
                "flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium",
                "bg-muted hover:bg-muted/80 text-foreground transition-colors"
              )}
            >
              <Filter className="w-4 h-4" />
              Filters
              <ChevronDown className={cn("w-4 h-4 transition-transform", showFilters && "rotate-180")} />
            </button>
          </div>

          {/* Filters Panel */}
          {showFilters && (
            <div className="bg-card rounded-xl p-4 border border-border space-y-4">
              <div>
                <h3 className="text-sm font-semibold text-card-foreground mb-3">Food Category</h3>
                <div className="flex flex-wrap gap-2">
                  <button
                    onClick={() => setSelectedCategory(null)}
                    className={cn(
                      "px-4 py-2 rounded-lg text-sm font-medium transition-all",
                      !selectedCategory ? "bg-primary text-primary-foreground" : "bg-muted hover:bg-muted/80 text-foreground"
                    )}
                  >
                    All Categories
                  </button>
                  {categories.map((category) => (
                    <button
                      key={category}
                      onClick={() => setSelectedCategory(category)}
                      className={cn(
                        "px-4 py-2 rounded-lg text-sm font-medium transition-all",
                        selectedCategory === category ? "bg-primary text-primary-foreground" : "bg-muted hover:bg-muted/80 text-foreground"
                      )}
                    >
                      {getCategoryLabel(category)}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Donations List */}
        <div className="space-y-3">
          {filteredDonations.length > 0 ? (
            filteredDonations.map((donation) => (
              <div key={donation.id} className="bg-card rounded-xl p-6 border border-border hover:border-border/60 transition-colors">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h3 className="text-lg font-semibold text-card-foreground mb-2">{donation.restaurantName}</h3>
                    <div className="flex items-center gap-3 text-sm text-muted-foreground">
                      <div className="flex items-center gap-1">
                        <Calendar className="w-4 h-4" />
                        {new Date(donation.donationDate).toLocaleDateString()}
                      </div>
                      <span className={cn("px-3 py-1 rounded-full text-xs font-medium capitalize", getCategoryColor(donation.category))}>
                        {getCategoryLabel(donation.category)}
                      </span>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-2xl font-bold text-chart-2">{donation.value}</p>
                    <p className="text-xs text-muted-foreground">{donation.quantity}</p>
                  </div>
                </div>

                <div className="mb-4">
                  <p className="text-xs text-muted-foreground mb-2">Items Received:</p>
                  <div className="flex flex-wrap gap-2">
                    {donation.items.map((item, idx) => (
                      <span
                        key={idx}
                        className="px-3 py-1 bg-muted rounded-full text-xs text-foreground"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="p-3 bg-muted/50 rounded-lg mb-4">
                  <p className="text-sm text-foreground">{donation.notes}</p>
                </div>

                <button
                  className={cn(
                    "px-4 py-2 rounded-lg text-sm font-medium",
                    "bg-muted hover:bg-muted/80 text-foreground transition-colors"
                  )}
                >
                  View Receipt
                </button>
              </div>
            ))
          ) : (
            <div className="bg-card rounded-xl p-12 border border-border text-center">
              <p className="text-muted-foreground mb-2">No food donations recorded yet.</p>
              <p className="text-sm text-muted-foreground">Once you establish partnerships, donations will appear here.</p>
            </div>
          )}
        </div>
      </div>
    </Layout>
  )
}
