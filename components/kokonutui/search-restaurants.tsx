"use client"

import { useState } from "react"
import Layout from "./layout"
import { Search, Sliders, MapPin, ChevronDown, Phone, Mail, MapPinned } from 'lucide-react'
import { cn } from "@/lib/utils"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import Link from "next/link"

interface Restaurant {
  id: string
  name: string
  cuisine: string
  distance: number
  rating: number
  matchScore: number
  address: string
  phone: string
  email?: string
  description: string
  signatureItems: string
  lastPickup?: string
}

const MOCK_RESTAURANTS: Restaurant[] = [
  {
    id: "1",
    name: "Giuseppe's Italian",
    cuisine: "Italian",
    distance: 0.8,
    rating: 4.7,
    matchScore: 95,
    address: "123 Main St",
    phone: "(555) 123-4567",
    email: "contact@giuseppes.com",
    description: "Neighborhood trattoria sharing surplus pasta trays, sauces, and produce from nightly service.",
    signatureItems: "Fresh pasta, roasted vegetables",
    lastPickup: "Today, 3:00 PM",
  },
  {
    id: "2",
    name: "Fresh & Greens Market",
    cuisine: "Farm to Table",
    distance: 0.5,
    rating: 4.8,
    matchScore: 92,
    address: "456 Oak Ave",
    phone: "(555) 234-5678",
    email: "hello@freshgreens.com",
    description: "Organic grocer providing crates of produce and dairy that are nearing sell-by dates.",
    signatureItems: "Organic vegetables, dairy",
    lastPickup: "Yesterday, 11:00 AM",
  },
  {
    id: "3",
    name: "The Golden Dragon",
    cuisine: "Asian",
    distance: 1.2,
    rating: 4.5,
    matchScore: 88,
    address: "789 Pine St",
    phone: "(555) 345-6789",
    email: "donate@goldendragon.co",
    description: "Modern Asian kitchen with individually packaged entrees ready for reheating.",
    signatureItems: "Rice bowls, stir fry kits",
    lastPickup: "Yesterday, 5:30 PM",
  },
  {
    id: "4",
    name: "Sunset Bistro",
    cuisine: "Contemporary",
    distance: 1.5,
    rating: 4.6,
    matchScore: 85,
    address: "321 Elm St",
    phone: "(555) 456-7890",
    email: "outreach@sunsetbistro.com",
    description: "Seasonal bistro donating prepared meals from private events and tastings.",
    signatureItems: "Seasonal entrees, sides",
    lastPickup: "2 days ago",
  },
  {
    id: "5",
    name: "Bella Pasta House",
    cuisine: "Italian",
    distance: 2.1,
    rating: 4.4,
    matchScore: 82,
    address: "654 Maple Dr",
    phone: "(555) 567-8901",
    email: "donations@bellapasta.com",
    description: "Family restaurant contributing pans of lasagna, bread, and soups twice a week.",
    signatureItems: "Lasagna, minestrone",
    lastPickup: "Last week",
  },
  {
    id: "6",
    name: "Taco Heaven",
    cuisine: "Mexican",
    distance: 0.9,
    rating: 4.3,
    matchScore: 79,
    address: "987 Cedar Ln",
    phone: "(555) 678-9012",
    email: "hello@tacoheaven.com",
    description: "Fast-casual taqueria donating ingredients and prepped fillings nightly.",
    signatureItems: "Beans, rice, taco fillings",
    lastPickup: "Today, 1:00 PM",
  },
]

export default function SearchRestaurants() {
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedCuisines, setSelectedCuisines] = useState<string[]>([])
  const [maxDistance, setMaxDistance] = useState(5)
  const [showFilters, setShowFilters] = useState(false)

  const cuisines = ["Italian", "Asian", "Farm to Table", "Mexican", "Contemporary", "American"]

  const filteredRestaurants = MOCK_RESTAURANTS.filter((restaurant) => {
    const matchesSearch =
      restaurant.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      restaurant.cuisine.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesCuisine = selectedCuisines.length === 0 || selectedCuisines.includes(restaurant.cuisine)
    const matchesDistance = restaurant.distance <= maxDistance
    return matchesSearch && matchesCuisine && matchesDistance
  })

  const toggleCuisine = (cuisine: string) => {
    setSelectedCuisines((prev) =>
      prev.includes(cuisine) ? prev.filter((c) => c !== cuisine) : [...prev, cuisine]
    )
  }

  return (
    <Layout>
      <div className="space-y-6">
        {/* Search Header */}
        <div className="bg-card rounded-xl p-6 border border-border">
          <h1 className="text-3xl font-bold text-card-foreground mb-6">Find Restaurant Donors</h1>

          {/* Search Bar */}
          <div className="relative mb-4">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-5 h-5" />
            <input
              type="text"
              placeholder="Search by restaurant name or cuisine..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className={cn(
                "w-full pl-10 pr-4 py-3 rounded-lg",
                "bg-background border border-border",
                "text-foreground placeholder-muted-foreground",
                "focus:outline-none focus:ring-2 focus:ring-primary"
              )}
            />
          </div>

          {/* Filter Toggle */}
          <button
            onClick={() => setShowFilters(!showFilters)}
            className={cn(
              "flex items-center gap-2 px-4 py-2 rounded-lg",
              "bg-muted hover:bg-muted/80",
              "text-foreground transition-colors"
            )}
          >
            <Sliders className="w-4 h-4" />
            Filters
            <ChevronDown className={cn("w-4 h-4 transition-transform", showFilters && "rotate-180")} />
          </button>
        </div>

        {/* Filters Panel */}
        {showFilters && (
          <div className="bg-card rounded-xl p-6 border border-border space-y-6">
            {/* Cuisines Filter */}
            <div>
              <h3 className="text-sm font-semibold text-card-foreground mb-3">Cuisine Types</h3>
              <div className="flex flex-wrap gap-2">
                {cuisines.map((cuisine) => (
                  <button
                    key={cuisine}
                    onClick={() => toggleCuisine(cuisine)}
                    className={cn(
                      "px-4 py-2 rounded-lg text-sm font-medium transition-all",
                      selectedCuisines.includes(cuisine)
                        ? "bg-primary text-primary-foreground"
                        : "bg-muted hover:bg-muted/80 text-foreground"
                    )}
                  >
                    {cuisine}
                  </button>
                ))}
              </div>
            </div>

            {/* Distance Filter */}
            <div>
              <div className="flex items-center justify-between mb-3">
                <h3 className="text-sm font-semibold text-card-foreground">Distance</h3>
                <span className="text-sm font-medium text-chart-2">{maxDistance} miles</span>
              </div>
              <input
                type="range"
                min="0.5"
                max="10"
                step="0.5"
                value={maxDistance}
                onChange={(e) => setMaxDistance(parseFloat(e.target.value))}
                className="w-full"
              />
            </div>
          </div>
        )}

        <div className="bg-card rounded-xl p-5 border border-dashed border-border/70 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm font-semibold text-card-foreground">Need to message multiple restaurants?</p>
            <p className="text-sm text-muted-foreground">Jump into the Contacted workspace and let the agent simulate outreach.</p>
          </div>
          <Link
            href="/contacted#agentic-outreach"
            className="inline-flex items-center justify-center px-4 py-2 rounded-lg text-sm font-medium bg-primary text-primary-foreground hover:bg-primary/90 transition-colors"
          >
            Open Agentic Outreach
          </Link>
        </div>

        {/* Results */}
        <div>
          <div className="mb-4">
            <p className="text-sm text-muted-foreground">
              Found <span className="font-semibold text-foreground">{filteredRestaurants.length}</span> matching restaurants
            </p>
          </div>

          <div className="grid gap-4">
            {filteredRestaurants.length > 0 ? (
              filteredRestaurants.map((restaurant) => (
                <div
                  key={restaurant.id}
                  className="bg-card rounded-xl p-6 border border-border hover:border-border/60 transition-colors"
                >
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <h3 className="text-lg font-semibold text-card-foreground mb-1">{restaurant.name}</h3>
                      <div className="flex items-center gap-4 text-sm text-muted-foreground">
                        <div className="flex items-center gap-1">
                          <MapPin className="w-4 h-4" />
                          {restaurant.distance} miles away
                        </div>
                        <span>Rating {restaurant.rating}</span>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-2xl font-bold text-chart-2">{restaurant.matchScore}%</div>
                      <p className="text-xs text-muted-foreground">AI Match Score</p>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4 mb-4 p-3 bg-muted/50 rounded-lg">
                    <div>
                      <p className="text-xs text-muted-foreground">Cuisine</p>
                      <p className="text-sm font-medium text-foreground">{restaurant.cuisine}</p>
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground">Address</p>
                      <p className="text-sm font-medium text-foreground">{restaurant.address}</p>
                    </div>
                  </div>

                  <div className="flex gap-2">
                    <Dialog>
                      <DialogTrigger asChild>
                        <Button
                          className={cn(
                            "flex-1 px-4 py-2 rounded-lg text-sm font-medium",
                            "bg-primary hover:bg-primary/90",
                            "text-primary-foreground transition-colors"
                          )}
                        >
                          Contact
                        </Button>
                      </DialogTrigger>
                      <DialogContent>
                        <DialogHeader>
                          <DialogTitle>Contact {restaurant.name}</DialogTitle>
                          <DialogDescription>Share your pickup schedule or ask about donation details</DialogDescription>
                        </DialogHeader>
                        <div className="space-y-4">
                          <div className="flex items-center gap-3 p-3 rounded-lg border border-border">
                            <Mail className="w-4 h-4 text-muted-foreground" />
                            <div>
                              <p className="text-xs text-muted-foreground">Email</p>
                              <p className="text-sm font-medium text-foreground">{restaurant.email ?? "info@example.com"}</p>
                            </div>
                          </div>
                          <div className="flex items-center gap-3 p-3 rounded-lg border border-border">
                            <Phone className="w-4 h-4 text-muted-foreground" />
                            <div>
                              <p className="text-xs text-muted-foreground">Phone</p>
                              <p className="text-sm font-medium text-foreground">{restaurant.phone}</p>
                            </div>
                          </div>
                          <div className="flex items-center gap-3 p-3 rounded-lg border border-border">
                            <MapPinned className="w-4 h-4 text-muted-foreground" />
                            <div>
                              <p className="text-xs text-muted-foreground">Address</p>
                              <p className="text-sm font-medium text-foreground">{restaurant.address}</p>
                            </div>
                          </div>
                        </div>
                      </DialogContent>
                    </Dialog>
                    <Dialog>
                      <DialogTrigger asChild>
                        <Button
                          variant="outline"
                          className={cn(
                            "flex-1 px-4 py-2 rounded-lg text-sm font-medium transition-colors",
                            "bg-muted hover:bg-muted/80 text-foreground"
                          )}
                        >
                          Learn More
                        </Button>
                      </DialogTrigger>
                      <DialogContent>
                        <DialogHeader>
                          <DialogTitle>{restaurant.name}</DialogTitle>
                          <DialogDescription>{restaurant.description}</DialogDescription>
                        </DialogHeader>
                        <div className="space-y-4 text-sm">
                          <div className="flex items-center gap-2 text-muted-foreground">
                            <MapPin className="w-4 h-4" />
                            <span>{restaurant.address}</span>
                          </div>
                          <div className="grid grid-cols-2 gap-3">
                            <div className="p-3 rounded-lg border border-border">
                              <p className="text-xs text-muted-foreground">Cuisine</p>
                              <p className="text-sm font-semibold text-foreground">{restaurant.cuisine}</p>
                            </div>
                            <div className="p-3 rounded-lg border border-border">
                              <p className="text-xs text-muted-foreground">Signature Items</p>
                              <p className="text-sm font-semibold text-foreground">{restaurant.signatureItems}</p>
                            </div>
                          </div>
                          {restaurant.lastPickup && (
                            <div className="p-3 rounded-lg bg-muted/50">
                              <p className="text-xs text-muted-foreground">Last pickup</p>
                              <p className="text-sm font-medium text-foreground">{restaurant.lastPickup}</p>
                            </div>
                          )}
                        </div>
                      </DialogContent>
                    </Dialog>
                  </div>
                </div>
              ))
            ) : (
              <div className="bg-card rounded-xl p-12 border border-border text-center">
                <p className="text-muted-foreground mb-2">No restaurants found matching your criteria.</p>
                <p className="text-sm text-muted-foreground">Try adjusting your filters or search query.</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </Layout>
  )
}

