"use client"

import type { ReactNode } from "react"
import { BarChart2, MapPin, Building2, CheckCircle, History, Settings, HelpCircle, Menu, Home, Search } from 'lucide-react'

import Link from "next/link"
import { useState } from "react"
import Image from "next/image"
import { usePathname } from "next/navigation"
import { cn } from "@/lib/utils"

export default function Sidebar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const pathname = usePathname()

  function handleNavigation() {
    setIsMobileMenuOpen(false)
  }

  function NavItem({
    href,
    icon: Icon,
    children,
  }: {
    href: string
    icon: typeof Home
    children: ReactNode
  }) {
    const isActive = pathname === href || pathname.startsWith(`${href}/`)

    return (
      <Link
        href={href}
        onClick={handleNavigation}
        aria-current={isActive ? "page" : undefined}
        className={cn(
          "flex items-center px-3 py-2 text-sm rounded-md transition-all border border-transparent",
          isActive
            ? "bg-muted text-foreground border-border/70 shadow-sm"
            : "text-muted-foreground hover:text-foreground hover:bg-muted",
        )}
      >
        <Icon className="h-4 w-4 mr-3 flex-shrink-0" />
        {children}
      </Link>
    )
  }

  return (
    <>
      {/* Mobile trigger */}
      <button
        type="button"
        className="lg:hidden fixed top-4 left-4 z-[70] p-2 rounded-lg bg-background shadow-md"
        onClick={() => setIsMobileMenuOpen((prev) => !prev)}
      >
        <Menu className="h-5 w-5 text-muted-foreground" />
      </button>

      {/* Sidebar */}
      <nav
        className={`fixed inset-y-0 left-0 z-[70] w-64 bg-background transform transition-transform duration-200 ease-in-out lg:translate-x-0 lg:static lg:w-64 border-r border-border ${
          isMobileMenuOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex h-full flex-col">
          {/* Logo */}
          <Link href="/" className="flex h-16 items-center gap-3 border-b border-border px-6">
            <Image src="/logo.svg" alt="FoodBridge logo" width={32} height={32} className="rounded-md" priority />
            <span className="text-lg font-semibold text-foreground hover:cursor-pointer">FoodBridge</span>
          </Link>

          {/* Navigation groups */}
          <div className="flex-grow overflow-y-auto p-4">
            <div className="space-y-6">
              {/* Main */}
              <div>
                <p className="px-3 mb-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                  Main
                </p>
                <div className="space-y-1">
                  <NavItem href="/dashboard" icon={Home}>
                    Dashboard
                  </NavItem>
                  <NavItem href="/search-restaurants" icon={Search}>
                    Find Restaurants
                  </NavItem>
                  <NavItem href="/analytics" icon={BarChart2}>
                    Analytics
                  </NavItem>
                </div>
              </div>

              {/* Restaurants */}
              <div>
                <p className="px-3 mb-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                  Tracking
                </p>
                <div className="space-y-1">
                  <NavItem href="/contacted" icon={CheckCircle}>
                    Contacted
                  </NavItem>
                  <NavItem href="/history" icon={History}>
                    Food History
                  </NavItem>
                </div>
              </div>

              {/* Organization */}
              <div>
                <p className="px-3 mb-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                  Settings
                </p>
                <div className="space-y-1">
                  <NavItem href="/organization" icon={Building2}>
                    Organization Profile
                  </NavItem>
                </div>
              </div>
            </div>
          </div>

          {/* Footer */}
          <div className="border-t border-border px-4 py-4">
            <div className="space-y-1">
              <NavItem href="#" icon={Settings}>
                Settings
              </NavItem>
              <NavItem href="#" icon={HelpCircle}>
                Help
              </NavItem>
            </div>
          </div>
        </div>
      </nav>

      {/* Mobile overlay */}
      {isMobileMenuOpen && (
        <div
          role="button"
          aria-label="Close sidebar"
          className="fixed inset-0 z-[65] bg-black/50 lg:hidden"
          onClick={() => setIsMobileMenuOpen(false)}
        />
      )}
    </>
  )
}


