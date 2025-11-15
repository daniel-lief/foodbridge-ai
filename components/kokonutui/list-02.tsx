import Link from "next/link"
import { cn } from "@/lib/utils"
import { Phone, Mail, CheckCircle, Clock, AlertCircle, ArrowRight } from 'lucide-react'

interface OutreachItem {
  id: string
  restaurantName: string
  contactMethod: string
  date: string
  status: "completed" | "pending" | "failed"
  notes: string
}

interface List02Props {
  outreach?: OutreachItem[]
  className?: string
}

const OUTREACH: OutreachItem[] = [
  {
    id: "1",
    restaurantName: "Giuseppe's Italian",
    contactMethod: "Phone",
    date: "Today, 10:30 AM",
    status: "completed",
    notes: "Interested in weekly pickups",
  },
  {
    id: "2",
    restaurantName: "Fresh & Greens Market",
    contactMethod: "Email",
    date: "Today, 2:15 PM",
    status: "pending",
    notes: "Awaiting response",
  },
  {
    id: "3",
    restaurantName: "The Golden Dragon",
    contactMethod: "Phone",
    date: "Yesterday, 3:00 PM",
    status: "completed",
    notes: "Confirmed partnership",
  },
  {
    id: "4",
    restaurantName: "Sunset Bistro",
    contactMethod: "Email",
    date: "2 days ago",
    status: "pending",
    notes: "First contact attempt",
  },
  {
    id: "5",
    restaurantName: "Main Street Cafe",
    contactMethod: "Phone",
    date: "3 days ago",
    status: "failed",
    notes: "No answer, will retry",
  },
  {
    id: "6",
    restaurantName: "Bella Pasta House",
    contactMethod: "In-person",
    date: "1 week ago",
    status: "completed",
    notes: "Manager meeting scheduled",
  },
]

export default function List02({ outreach = OUTREACH, className }: List02Props) {
  const getStatusIcon = (status: string) => {
    switch (status) {
      case "completed":
        return <CheckCircle className="w-4 h-4 text-chart-2" />
      case "pending":
        return <Clock className="w-4 h-4 text-chart-1" />
      case "failed":
        return <AlertCircle className="w-4 h-4 text-destructive" />
      default:
        return null
    }
  }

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
      <div className="p-4">
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-sm font-semibold text-card-foreground">
            Outreach Log
            <span className="text-xs font-normal text-muted-foreground ml-1">({outreach.length} contacts)</span>
          </h2>
          <span className="text-xs text-muted-foreground">This Month</span>
        </div>

        <div className="space-y-1">
          {outreach.map((item) => (
            <div
              key={item.id}
              className={cn(
                "group flex items-center gap-3",
                "p-2 rounded-lg",
                "hover:bg-muted",
                "transition-all duration-200",
              )}
            >
              <div className="p-2 rounded-lg bg-muted border border-border">
                {item.contactMethod === "Phone" ? (
                  <Phone className="w-3.5 h-3.5 text-foreground" />
                ) : (
                  <Mail className="w-3.5 h-3.5 text-foreground" />
                )}
              </div>

              <div className="flex-1 flex items-center justify-between min-w-0">
                <div className="space-y-0.5">
                  <h3 className="text-xs font-medium text-card-foreground">{item.restaurantName}</h3>
                  <p className="text-[11px] text-muted-foreground">{item.date}</p>
                </div>

                <div className="flex items-center gap-1.5 pl-3">
                  {getStatusIcon(item.status)}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="p-2 border-t border-border">
        <Link
          href="/contacted"
          className={cn(
            "w-full flex items-center justify-center gap-2",
            "py-2 px-3 rounded-lg",
            "text-xs font-medium",
            "bg-primary",
            "text-primary-foreground",
            "hover:bg-primary/90",
            "shadow-sm hover:shadow",
            "transform transition-all duration-200",
            "hover:-translate-y-0.5",
            "active:translate-y-0",
          )}
        >
          <span>View All Outreach</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      </div>
    </div>
  )
}
