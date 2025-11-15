"use client"

import { DropdownMenu, DropdownMenuContent, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { Bell, ChevronRight } from 'lucide-react'
import Profile01 from "./profile-01"
import Link from "next/link"
import { ThemeToggle } from "../theme-toggle"
import { usePathname } from "next/navigation"
import Image from "next/image"

interface BreadcrumbItem {
  label: string
  href?: string
}

export default function TopNav() {
  const pathname = usePathname()
  const segmentLabels: Record<string, string> = {
    dashboard: "Dashboard",
    "search-restaurants": "Find Restaurants",
    contacted: "Contacted",
    analytics: "Analytics",
    history: "Food History",
    organization: "Organization",
  }

  const formatSegment = (segment: string) =>
    segmentLabels[segment] ??
    segment
      .split("-")
      .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
      .join(" ")

  const activeSegments = (() => {
    if (!pathname || pathname === "/") {
      return ["dashboard"]
    }
    const pieces = pathname.split("/").filter(Boolean)
    return pieces.length ? pieces : ["dashboard"]
  })()

  const breadcrumbs: BreadcrumbItem[] = [
    { label: "FoodBridge", href: "/dashboard" },
    ...activeSegments.map((segment, index) => {
      const href = "/" + activeSegments.slice(0, index + 1).join("/")
      return {
        label: formatSegment(segment),
        href: index === activeSegments.length - 1 ? undefined : href,
      }
    }),
  ]

  return (
    <nav className="px-3 sm:px-6 flex items-center justify-between bg-background border-b border-border h-full">
      <div className="font-medium text-sm hidden sm:flex items-center space-x-1 truncate max-w-[300px]">
        {breadcrumbs.map((item, index) => (
          <div key={item.label} className="flex items-center">
            {index > 0 && <ChevronRight className="h-4 w-4 text-muted-foreground mx-1" />}
            {item.href ? (
              <Link href={item.href} className="text-muted-foreground hover:text-foreground transition-colors">
                {item.label}
              </Link>
            ) : (
              <span className="text-foreground">{item.label}</span>
            )}
          </div>
        ))}
      </div>

      <div className="flex items-center gap-2 sm:gap-4 ml-auto sm:ml-0">
        <button type="button" className="p-1.5 sm:p-2 hover:bg-muted rounded-full transition-colors">
          <Bell className="h-4 w-4 sm:h-5 sm:w-5 text-muted-foreground" />
        </button>

        <ThemeToggle />

        <DropdownMenu>
          <DropdownMenuTrigger className="focus:outline-none">
            <Image
              src="/logo.svg"
              alt="FoodBridge logo"
              width={32}
              height={32}
              className="rounded-full ring-2 ring-border shadow-sm cursor-pointer"
              priority
            />
          </DropdownMenuTrigger>
          <DropdownMenuContent
            align="end"
            sideOffset={8}
            className="w-[280px] sm:w-80 bg-popover border-border rounded-lg shadow-lg"
          >
            <Profile01 />
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </nav>
  )
}


