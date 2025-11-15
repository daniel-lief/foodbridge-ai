import { cn } from "@/lib/utils"
import { MapPin, Calendar, LucideIcon, ArrowRight, CheckCircle2, Clock, Utensils } from 'lucide-react'
import React from "react"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"

interface PartnershipItem {
  id: string
  restaurantName: string
  cuisine: string
  icon: LucideIcon
  iconStyle: string
  dateEstablished: string
  lastPickup?: string
  foodItems: string
  status: "active" | "paused" | "new"
  itemsReceived?: number
  address: string
  description: string
}

interface List03Props {
  items?: PartnershipItem[]
  className?: string
}

const iconStyles = {
  active: "bg-chart-2/20 text-chart-2",
  paused: "bg-chart-1/20 text-chart-1",
  new: "bg-chart-4/20 text-chart-4",
}

const statusConfig = {
  new: {
    icon: Clock,
    class: "text-chart-4",
    bg: "bg-chart-4/20",
  },
  active: {
    icon: CheckCircle2,
    class: "text-chart-2",
    bg: "bg-chart-2/20",
  },
  paused: {
    icon: Clock,
    class: "text-chart-1",
    bg: "bg-chart-1/20",
  },
}

const ITEMS: PartnershipItem[] = [
  {
    id: "1",
    restaurantName: "Giuseppe's Italian",
    cuisine: "Italian",
    icon: MapPin,
    iconStyle: "active",
    dateEstablished: "Est: 2 months ago",
    lastPickup: "Today, 3:00 PM",
    foodItems: "Fresh pasta, vegetables, bread",
    status: "active",
    itemsReceived: 24,
    address: "123 Main St, San Francisco, CA",
    description: "Family-owned trattoria donating surplus pasta trays and produce twice a week.",
  },
  {
    id: "2",
    restaurantName: "Fresh & Greens Market",
    cuisine: "Farm to Table",
    icon: MapPin,
    iconStyle: "new",
    dateEstablished: "Est: 1 week ago",
    foodItems: "Produce, organic vegetables",
    status: "new",
    itemsReceived: 5,
    address: "456 Oak Ave, Oakland, CA",
    description: "Local market sharing organic fruits, vegetables, and dairy approaching sell-by.",
  },
  {
    id: "3",
    restaurantName: "The Golden Dragon",
    cuisine: "Asian",
    icon: MapPin,
    iconStyle: "active",
    dateEstablished: "Est: 1 month ago",
    lastPickup: "Yesterday, 5:00 PM",
    foodItems: "Rice, noodles, prepared dishes",
    status: "active",
    itemsReceived: 18,
    address: "789 Pine St, Berkeley, CA",
    description: "Modern Asian restaurant offering prepared meals packaged nightly for shelters.",
  },
]

export default function List03({ items = ITEMS, className }: List03Props) {
  return (
    <div className={cn("w-full overflow-x-auto scrollbar-none", className)}>
      <div className="flex gap-3 min-w-full p-1">
        {items.map((item) => (
          <Dialog key={item.id}>
            <div
              className={cn(
                "flex flex-col",
                "w-[280px] shrink-0",
                "bg-card",
                "rounded-xl",
                "border border-border",
                "hover:border-border/80",
                "transition-all duration-200",
                "shadow-sm backdrop-blur-xl",
              )}
            >
              <div className="p-4 space-y-3">
                <div className="flex items-start justify-between">
                  <div className={cn("p-2 rounded-lg", iconStyles[item.iconStyle as keyof typeof iconStyles])}>
                    <Utensils className="w-4 h-4" />
                  </div>
                  <div
                    className={cn(
                      "px-2 py-1 rounded-full text-xs font-medium flex items-center gap-1.5",
                      statusConfig[item.status].bg,
                      statusConfig[item.status].class,
                    )}
                  >
                    {React.createElement(statusConfig[item.status].icon, { className: "w-3.5 h-3.5" })}
                    {item.status.charAt(0).toUpperCase() + item.status.slice(1)}
                  </div>
                </div>

                <div>
                  <h3 className="text-sm font-medium text-card-foreground mb-1">{item.restaurantName}</h3>
                  <p className="text-xs text-muted-foreground line-clamp-2">{item.cuisine}</p>
                </div>

                {item.itemsReceived !== undefined && (
                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-muted-foreground">Donations</span>
                      <span className="text-card-foreground font-semibold">{item.itemsReceived}</span>
                    </div>
                    <div className="h-1.5 bg-muted rounded-full overflow-hidden">
                      <div
                        className="h-full bg-primary rounded-full transition-all duration-300"
                        style={{ width: `${Math.min(item.itemsReceived * 5, 100)}%` }}
                      />
                    </div>
                  </div>
                )}

                {item.foodItems && (
                  <div className="flex items-center gap-1.5 pt-2">
                    <Utensils className="w-3.5 h-3.5 text-muted-foreground" />
                    <span className="text-xs text-muted-foreground line-clamp-1">{item.foodItems}</span>
                  </div>
                )}

                <div className="flex items-center text-xs text-muted-foreground">
                  <Calendar className="w-3.5 h-3.5 mr-1.5" />
                  <span>{item.dateEstablished}</span>
                </div>
              </div>

              <div className="mt-auto border-t border-border">
                <DialogTrigger
                  className={cn(
                    "w-full flex items-center justify-center gap-2",
                    "py-2.5 px-3",
                    "text-xs font-medium",
                    "text-muted-foreground",
                    "hover:text-foreground",
                    "hover:bg-muted",
                    "transition-colors duration-200",
                  )}
                >
                  View Details
                  <ArrowRight className="w-3.5 h-3.5" />
                </DialogTrigger>
              </div>
            </div>

            <DialogContent>
              <DialogHeader>
                <DialogTitle>{item.restaurantName}</DialogTitle>
                <DialogDescription>{item.description}</DialogDescription>
              </DialogHeader>
              <div className="space-y-4 text-sm">
                <div className="flex items-center gap-2 text-muted-foreground">
                  <MapPin className="w-4 h-4" />
                  <span>{item.address}</span>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div className="p-3 rounded-lg border border-border">
                    <p className="text-xs text-muted-foreground">Cuisine</p>
                    <p className="text-sm font-semibold text-foreground">{item.cuisine}</p>
                  </div>
                  <div className="p-3 rounded-lg border border-border">
                    <p className="text-xs text-muted-foreground">Latest Donation</p>
                    <p className="text-sm font-semibold text-foreground">{item.foodItems}</p>
                  </div>
                </div>
                {item.lastPickup && (
                  <div className="p-3 rounded-lg bg-muted/50">
                    <p className="text-xs text-muted-foreground">Last pickup</p>
                    <p className="text-sm font-medium text-foreground">{item.lastPickup}</p>
                  </div>
                )}
              </div>
            </DialogContent>
          </Dialog>
        ))}
      </div>
    </div>
  )
}
