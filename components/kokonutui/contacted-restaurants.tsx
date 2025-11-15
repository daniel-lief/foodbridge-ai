"use client"

import { useEffect, useRef, useState } from "react"
import Layout from "./layout"
import { Phone, Mail, Calendar, CheckCircle, Clock, AlertCircle, Trash2, Edit2 } from 'lucide-react'
import { cn } from "@/lib/utils"
import { Spinner } from "@/components/ui/spinner"

interface ContactRecord {
  id: string
  restaurantName: string
  contactDate: string
  contactMethod: "phone" | "email" | "in-person"
  contactPerson: string
  notes: string
  status: "success" | "pending" | "failed"
  nextFollowUp?: string
}

const MOCK_CONTACTS: ContactRecord[] = [
  {
    id: "1",
    restaurantName: "Giuseppe's Italian",
    contactDate: "2024-11-14",
    contactMethod: "phone",
    contactPerson: "Manager - Tony",
    notes: "Very interested in weekly pickups. Discussed best times for collection.",
    status: "success",
    nextFollowUp: "2024-11-21",
  },
  {
    id: "2",
    restaurantName: "Fresh & Greens Market",
    contactDate: "2024-11-13",
    contactMethod: "email",
    contactPerson: "info@freshgreens.com",
    notes: "Initial inquiry sent. Awaiting response from management.",
    status: "pending",
    nextFollowUp: "2024-11-20",
  },
  {
    id: "3",
    restaurantName: "The Golden Dragon",
    contactDate: "2024-11-12",
    contactMethod: "in-person",
    contactPerson: "Owner - Chen Wu",
    notes: "Had productive meeting. Committed to monthly donations of prepared dishes.",
    status: "success",
    nextFollowUp: "2024-12-12",
  },
  {
    id: "4",
    restaurantName: "Sunset Bistro",
    contactDate: "2024-11-10",
    contactMethod: "email",
    contactPerson: "info@sunsetbistro.com",
    notes: "First email attempt. Need to follow up with phone call.",
    status: "failed",
    nextFollowUp: "2024-11-17",
  },
  {
    id: "5",
    restaurantName: "Bella Pasta House",
    contactDate: "2024-11-08",
    contactMethod: "phone",
    contactPerson: "Chef - Maria",
    notes: "Discussed donation process. Manager will present to ownership.",
    status: "pending",
    nextFollowUp: "2024-11-22",
  },
]

const CONTACT_MODES = [
  { value: "email", label: "Email blast", helper: "Personalized copy via inbox" },
  { value: "phone", label: "Phone concierge", helper: "Live calling script + handoff" },
  { value: "sms", label: "SMS nudge", helper: "Short reminders to confirm pickups" },
]

export default function ContactedRestaurants() {
  const [contacts, setContacts] = useState<ContactRecord[]>(MOCK_CONTACTS)
  const [filterStatus, setFilterStatus] = useState<string | null>(null)
  const [sortBy, setSortBy] = useState<"date" | "restaurant">("date")
  const [selectedContactIds, setSelectedContactIds] = useState<string[]>([])
  const [contactMode, setContactMode] = useState<"email" | "phone" | "sms">("email")
  const [agentStatus, setAgentStatus] = useState<"idle" | "running" | "success">("idle")
  const [agentLog, setAgentLog] = useState<string[]>([])
  const agentTimers = useRef<NodeJS.Timeout[]>([])

  const clearAgentTimers = () => {
    agentTimers.current.forEach((timeoutId) => clearTimeout(timeoutId))
    agentTimers.current = []
  }

  useEffect(() => {
    return () => {
      clearAgentTimers()
    }
  }, [])

  const toggleSelection = (id: string) => {
    setSelectedContactIds((prev) =>
      prev.includes(id) ? prev.filter((contactId) => contactId !== id) : [...prev, id],
    )
  }

  const selectedContacts = contacts.filter((contact) => selectedContactIds.includes(contact.id))

  const runAgenticOutreach = () => {
    if (!selectedContactIds.length) {
      setAgentStatus("idle")
      setAgentLog(["Select at least one restaurant for the agentic outreach."])
      return
    }

    clearAgentTimers()
    setAgentStatus("running")
    setAgentLog([`Calibrating ${contactMode} outreach persona...`])

    const previewNames =
      selectedContacts
        .slice(0, 2)
        .map((contact) => contact.restaurantName)
        .join(", ") + (selectedContacts.length > 2 ? ` +${selectedContacts.length - 2} more` : "")

    const steps = [
      `Reviewing latest call notes for ${previewNames || "selected partners"}...`,
      `Drafting ${contactMode === "email" ? "email copy" : contactMode === "phone" ? "call scripts" : "SMS prompts"} tailored to each restaurant.`,
      `Dispatching ${contactMode.toUpperCase()} outreach to ${selectedContacts.length} contact${selectedContacts.length > 1 ? "s" : ""}.`,
      "Listening for confirmations and logging next follow-ups.",
    ]

    steps.forEach((message, index) => {
      const timeoutId = setTimeout(() => {
        setAgentLog((prev) => [...prev, message])
        if (index === steps.length - 1) {
          setAgentStatus("success")
        }
      }, (index + 1) * 1300)
      agentTimers.current.push(timeoutId)
    })
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "success":
        return <CheckCircle className="w-5 h-5 text-chart-2" />
      case "pending":
        return <Clock className="w-5 h-5 text-chart-1" />
      case "failed":
        return <AlertCircle className="w-5 h-5 text-destructive" />
      default:
        return null
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "success":
        return "bg-chart-2/20 text-chart-2"
      case "pending":
        return "bg-chart-1/20 text-chart-1"
      case "failed":
        return "bg-destructive/20 text-destructive"
      default:
        return "bg-muted text-foreground"
    }
  }

  const getMethodIcon = (method: string) => {
    switch (method) {
      case "phone":
        return <Phone className="w-4 h-4" />
      case "email":
        return <Mail className="w-4 h-4" />
      case "in-person":
        return <Calendar className="w-4 h-4" />
      default:
        return null
    }
  }

  const filteredContacts = filterStatus
    ? contacts.filter((c) => c.status === filterStatus)
    : contacts

  const sortedContacts = [...filteredContacts].sort((a, b) => {
    if (sortBy === "date") {
      return new Date(b.contactDate).getTime() - new Date(a.contactDate).getTime()
    }
    return a.restaurantName.localeCompare(b.restaurantName)
  })

  const selectionCandidates = [...contacts].sort((a, b) => a.restaurantName.localeCompare(b.restaurantName))
  const selectedCount = selectedContactIds.length
  const isAgentRunning = agentStatus === "running"

  return (
    <Layout>
      <div className="space-y-6">
        {/* Header */}
        <div className="bg-card rounded-xl p-6 border border-border">
          <h1 className="text-3xl font-bold text-card-foreground mb-2">Contacted Restaurants</h1>
          <p className="text-muted-foreground">Track all restaurant outreach attempts and follow-ups</p>
        </div>

        {/* Agentic outreach */}
        <section id="agentic-outreach" className="bg-card rounded-2xl p-6 border border-border space-y-5">
          <div className="flex flex-col gap-1 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <h2 className="text-xl font-semibold text-card-foreground">Agentic AI Outreach</h2>
              <p className="text-sm text-muted-foreground">
                Select restaurants and a contact method. FoodBridge Agent will simulate the outreach flow.
              </p>
            </div>
            <p className="text-sm text-muted-foreground">{selectedCount} selected</p>
          </div>

          <div className="grid gap-6 lg:grid-cols-3">
            <div className="lg:col-span-2 space-y-2 max-h-72 overflow-y-auto pr-2">
              {selectionCandidates.map((contact) => {
                const checked = selectedContactIds.includes(contact.id)
                return (
                  <label
                    key={contact.id}
                    className={cn(
                      "flex items-center gap-3 rounded-xl border px-3 py-2 text-sm transition-all duration-200 cursor-pointer",
                      checked ? "border-primary bg-primary/5 shadow-sm" : "border-border hover:border-border/70",
                    )}
                  >
                    <input
                      type="checkbox"
                      className="h-4 w-4 rounded border-border text-primary focus:ring-primary"
                      checked={checked}
                      onChange={() => toggleSelection(contact.id)}
                    />
                    <div className="flex-1 min-w-0">
                      <p className="font-semibold text-card-foreground">{contact.restaurantName}</p>
                      <p className="text-xs text-muted-foreground">
                        Last contacted {new Date(contact.contactDate).toLocaleDateString()} - {contact.contactMethod}
                      </p>
                    </div>
                  </label>
                )
              })}
            </div>

            <div className="space-y-4">
              <div>
                <p className="text-sm font-semibold text-card-foreground">Contact mode</p>
                <div className="mt-3 space-y-2">
                  {CONTACT_MODES.map((mode) => (
                    <button
                      key={mode.value}
                      type="button"
                      onClick={() => setContactMode(mode.value as typeof contactMode)}
                      className={cn(
                        "w-full text-left rounded-xl border px-4 py-3 transition-all duration-200",
                        contactMode === mode.value
                          ? "border-primary bg-primary/5 text-foreground shadow-sm"
                          : "border-border text-muted-foreground hover:border-border/70",
                      )}
                    >
                      <p className="text-sm font-semibold">{mode.label}</p>
                      <p className="text-xs">{mode.helper}</p>
                    </button>
                  ))}
                </div>
              </div>

              <div className="bg-muted/60 rounded-xl p-3 min-h-[140px] text-sm space-y-2 overflow-auto">
                {agentLog.length === 0 ? (
                  <p className="text-muted-foreground">
                    Select one or more restaurants, choose a contact mode, and launch the agent to watch the simulated steps.
                  </p>
                ) : (
                  agentLog.map((entry, index) => (
                    <div key={`${entry}-${index}`} className="flex items-start gap-2">
                      {index === agentLog.length - 1 && isAgentRunning ? (
                        <Spinner className="h-3.5 w-3.5 text-primary mt-1" />
                      ) : (
                        <span className="mt-2 h-1.5 w-1.5 rounded-full bg-primary/70" />
                      )}
                      <p className="text-foreground">{entry}</p>
                    </div>
                  ))
                )}
              </div>

              {agentStatus === "success" && (
                <div className="text-xs font-medium text-chart-2">
                  Agent logged outreach notes and scheduled follow-ups.
                </div>
              )}

              <div className="flex flex-col sm:flex-row gap-3">
                <button
                  type="button"
                  onClick={runAgenticOutreach}
                  disabled={isAgentRunning}
                  className={cn(
                    "flex-1 px-4 py-2 rounded-lg text-sm font-medium transition-colors",
                    isAgentRunning
                      ? "bg-muted text-muted-foreground cursor-not-allowed"
                      : "bg-primary text-primary-foreground hover:bg-primary/90",
                  )}
                >
                  {isAgentRunning ? "Agent contacting..." : "Launch Agentic Outreach"}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    clearAgentTimers()
                    setAgentStatus("idle")
                    setAgentLog([])
                    setSelectedContactIds([])
                  }}
                  className="px-4 py-2 rounded-lg text-sm font-medium border border-border text-foreground hover:bg-muted/50 transition-colors"
                >
                  Reset
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {[
            { label: "Total Contacts", count: contacts.length, icon: "📞", color: "bg-blue-500/20 text-blue-600" },
            { label: "Successful", count: contacts.filter((c) => c.status === "success").length, icon: "✓", color: "bg-chart-2/20 text-chart-2" },
            { label: "Pending", count: contacts.filter((c) => c.status === "pending").length, icon: "⏱", color: "bg-chart-1/20 text-chart-1" },
          ].map((stat) => (
            <div key={stat.label} className="bg-card rounded-lg p-4 border border-border">
              <p className="text-xs text-muted-foreground mb-1">{stat.label}</p>
              <div className="flex items-end justify-between">
                <span className="text-2xl font-bold text-card-foreground">{stat.count}</span>
              </div>
            </div>
          ))}
        </div>

        {/* Filters and Sort */}
        <div className="flex flex-col sm:flex-row gap-3 items-start sm:items-center justify-between bg-card rounded-lg p-4 border border-border">
          <div className="flex gap-2 flex-wrap">
            <button
              onClick={() => setFilterStatus(null)}
              className={cn(
                "px-4 py-2 rounded-lg text-sm font-medium transition-all",
                !filterStatus ? "bg-primary text-primary-foreground" : "bg-muted hover:bg-muted/80 text-foreground"
              )}
            >
              All
            </button>
            {["success", "pending", "failed"].map((status) => (
              <button
                key={status}
                onClick={() => setFilterStatus(status)}
                className={cn(
                  "px-4 py-2 rounded-lg text-sm font-medium transition-all capitalize",
                  filterStatus === status ? "bg-primary text-primary-foreground" : "bg-muted hover:bg-muted/80 text-foreground"
                )}
              >
                {status}
              </button>
            ))}
          </div>

          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as "date" | "restaurant")}
            className={cn(
              "px-4 py-2 rounded-lg text-sm font-medium",
              "bg-muted hover:bg-muted/80 text-foreground",
              "border border-border focus:outline-none focus:ring-2 focus:ring-primary"
            )}
          >
            <option value="date">Sort by Date</option>
            <option value="restaurant">Sort by Name</option>
          </select>
        </div>

        {/* Contacts List */}
        <div className="space-y-3">
          {sortedContacts.length > 0 ? (
            sortedContacts.map((contact) => (
              <div key={contact.id} className="bg-card rounded-xl p-6 border border-border hover:border-border/60 transition-colors">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-start gap-4 flex-1">
                    <div className="mt-1">{getStatusIcon(contact.status)}</div>
                    <div className="flex-1">
                      <h3 className="text-lg font-semibold text-card-foreground mb-2">{contact.restaurantName}</h3>
                      <div className="flex flex-wrap gap-3 text-sm text-muted-foreground">
                        <div className="flex items-center gap-1">
                          {getMethodIcon(contact.contactMethod)}
                          <span className="capitalize">{contact.contactMethod}</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <Calendar className="w-4 h-4" />
                          {new Date(contact.contactDate).toLocaleDateString()}
                        </div>
                        <div className="flex items-center gap-1">
                          <span>{contact.contactPerson}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className={cn("px-3 py-1 rounded-full text-xs font-medium capitalize", getStatusColor(contact.status))}>
                    {contact.status}
                  </div>
                </div>

                <div className="p-3 bg-muted/50 rounded-lg mb-4">
                  <p className="text-sm text-foreground">{contact.notes}</p>
                </div>

                {contact.nextFollowUp && (
                  <div className="mb-4 p-3 bg-chart-1/10 rounded-lg">
                    <p className="text-xs text-muted-foreground">Next Follow-up</p>
                    <p className="text-sm font-medium text-foreground">{new Date(contact.nextFollowUp).toLocaleDateString()}</p>
                  </div>
                )}

                <div className="flex gap-2">
                  <button
                    className={cn(
                      "flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium",
                      "bg-muted hover:bg-muted/80 text-foreground transition-colors"
                    )}
                  >
                    <Edit2 className="w-4 h-4" />
                    Edit
                  </button>
                  <button
                    className={cn(
                      "flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium",
                      "bg-destructive/20 hover:bg-destructive/30 text-destructive transition-colors"
                    )}
                  >
                    <Trash2 className="w-4 h-4" />
                    Delete
                  </button>
                </div>
              </div>
            ))
          ) : (
            <div className="bg-card rounded-xl p-12 border border-border text-center">
              <p className="text-muted-foreground mb-2">No contacted restaurants yet.</p>
              <p className="text-sm text-muted-foreground">Start reaching out to restaurants from the search page.</p>
            </div>
          )}
        </div>
      </div>
    </Layout>
  )
}


