import Link from "next/link"
import { cn } from "@/lib/utils"
import { Star, MapPin, Phone, Globe, ExternalLink } from 'lucide-react'

interface RestaurantItem {
  id: string
  name: string
  type: string
  distance: string
  rating: number
  matchScore: number
  cuisine: string
}

interface List01Props {
  restaurants?: RestaurantItem[]
  className?: string
}

const RESTAURANTS: RestaurantItem[] = [
  {
    id: "1",
    name: "Giuseppe's Italian",
    type: "Italian Restaurant",
    distance: "0.8 mi",
    rating: 4.7,
    matchScore: 95,
    cuisine: "Italian",
  },
  {
    id: "2",
    name: "The Golden Dragon",
    type: "Asian Cuisine",
    distance: "1.2 mi",
    rating: 4.5,
    matchScore: 88,
    cuisine: "Asian",
  },
  {
    id: "3",
    name: "Fresh & Greens Market",
    type: "Farm to Table",
    distance: "0.5 mi",
    rating: 4.8,
    matchScore: 92,
    cuisine: "Vegetarian",
  },
  {
    id: "4",
    name: "Sunset Bistro",
    type: "Contemporary American",
    distance: "1.5 mi",
    rating: 4.6,
    matchScore: 85,
    cuisine: "American",
  },
  {
    id: "5",
    name: "Bella Pasta House",
    type: "Italian Casual",
    distance: "2.1 mi",
    rating: 4.4,
    matchScore: 82,
    cuisine: "Italian",
  },
]

export default function List01({ restaurants = RESTAURANTS, className }: List01Props) {
  return (
    <div
      className={cn(
        "w-full max-w-xl mx-auto",
        "bg-card",
        "border border-border",
        "rounded-xl shadow-sm backdrop-blur-xl",
        className,
      )}
    >
      {/* Header Section */}
      <div className="p-4 border-b border-border">
        <p className="text-xs text-muted-foreground">AI-Matched Restaurants</p>
        <h1 className="text-2xl font-semibold text-card-foreground">{restaurants.length} Available</h1>
      </div>

      {/* Restaurants List */}
      <div className="p-3">
        <div className="flex items-center justify-between mb-2">
          <h2 className="text-xs font-medium text-card-foreground">Top Matches</h2>
        </div>

        <div className="space-y-1">
          {restaurants.map((restaurant) => (
            <div
              key={restaurant.id}
              className={cn(
                "group flex items-center justify-between",
                "p-3 rounded-lg",
                "hover:bg-muted",
                "transition-all duration-200",
              )}
            >
              <div className="flex items-center gap-2 flex-1">
                <div className="p-2 rounded-lg bg-chart-2/20 text-chart-2">
                  <MapPin className="w-3.5 h-3.5" />
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="text-xs font-medium text-card-foreground">{restaurant.name}</h3>
                  <div className="flex items-center gap-2">
                    <p className="text-[11px] text-muted-foreground">{restaurant.distance}</p>
                    <div className="flex items-center gap-0.5">
                      <Star className="w-3 h-3 fill-chart-1 text-chart-1" />
                      <span className="text-[11px] text-muted-foreground">{restaurant.rating}</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="text-right">
                <span className="text-xs font-semibold text-chart-2">{restaurant.matchScore}%</span>
                <p className="text-[11px] text-muted-foreground">match</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Footer with buttons */}
      <div className="p-2 border-t border-border">
        <Link
          href="/search-restaurants"
          className={cn(
            "w-full flex items-center justify-center gap-2",
            "py-2 px-3 rounded-lg",
            "text-xs font-medium",
            "bg-primary",
            "text-primary-foreground",
            "hover:bg-primary/90",
            "shadow-sm hover:shadow",
            "transition-all duration-200",
          )}
        >
          <ExternalLink className="w-3.5 h-3.5" />
          <span>View All Recommendations</span>
        </Link>
      </div>
    </div>
  )
}
