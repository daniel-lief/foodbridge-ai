"use client"

import { useMemo, useState } from "react"
import Layout from "./layout"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Slider } from "@/components/ui/slider"
import { Checkbox } from "@/components/ui/checkbox"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"
import { CheckCircle2, MapPin, NotebookPen, Utensils } from "lucide-react"

type ServiceModel = "pickup" | "delivery" | "either"

interface PreferencesState {
  orgName: string
  contactName: string
  email: string
  phone: string
  mission: string
  mealsServed: string
  cuisines: string[]
  cuisineNotes: string
  quality: number
  dietaryNeeds: string
  serviceModel: ServiceModel
  preferredRadius: number
  preferredLocations: string
  zipCodes: string
  days: string[]
  deliveryWindows: string
  notes: string
}

const cuisineOptions = [
  "Italian",
  "Asian",
  "Mexican",
  "Vegetarian",
  "Vegan",
  "Mediterranean",
  "American",
  "Indian",
  "Middle Eastern",
  "Seafood",
]

const dayOptions = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"]

const serviceModels: { label: string; value: ServiceModel; description: string }[] = [
  { label: "We can pick up", value: "pickup", description: "Drivers available for daily pick ups" },
  { label: "Need delivery", value: "delivery", description: "Prefer donors deliver directly to us" },
  { label: "Flexible / either", value: "either", description: "Open to pickup or delivery depending on partner" },
]

const createDefaultState = (): PreferencesState => ({
  orgName: "Bay Area Food Alliance",
  contactName: "Pat Lee",
  email: "pat@bayfoodalliance.org",
  phone: "(555) 214-9080",
  mission: "Serve fresh meals nightly to shelters and senior centers across the Bay Area.",
  mealsServed: "200 meals per day",
  cuisines: ["Italian", "Asian", "Vegetarian"],
  cuisineNotes: "Open to most cuisines as long as portions are easy to reheat.",
  quality: 80,
  dietaryNeeds: "Low-sodium options twice per week. Vegetarian trays every Friday.",
  serviceModel: "pickup",
  preferredRadius: 10,
  preferredLocations: "San Francisco, Oakland, Berkeley",
  zipCodes: "94103, 94607, 94704",
  days: ["Mon", "Wed", "Fri"],
  deliveryWindows: "Weekdays 11:00 AM - 3:00 PM, Sundays after 9:00 AM.",
  notes: "Need compostable packaging when possible. Please avoid shellfish donations.",
})

export default function OrganizationPreferences() {
  const [preferences, setPreferences] = useState<PreferencesState>(() => createDefaultState())
  const [lastSaved, setLastSaved] = useState<Date | null>(null)

  const handleInputChange = (field: keyof PreferencesState) => (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const value = event.target.value
    setPreferences((prev) => ({ ...prev, [field]: value }))
  }

  const handleCuisineChange = (cuisine: string, checked: boolean) => {
    setPreferences((prev) => {
      const cuisines = checked ? Array.from(new Set([...prev.cuisines, cuisine])) : prev.cuisines.filter((item) => item !== cuisine)
      return { ...prev, cuisines }
    })
  }

  const handleDayToggle = (day: string, checked: boolean) => {
    setPreferences((prev) => {
      const days = checked ? Array.from(new Set([...prev.days, day])) : prev.days.filter((item) => item !== day)
      return { ...prev, days }
    })
  }

  const handleServiceModelChange = (value: ServiceModel) => {
    setPreferences((prev) => ({ ...prev, serviceModel: value }))
  }

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setLastSaved(new Date())
  }

  const qualityLabel = useMemo(() => {
    if (preferences.quality >= 85) return "Chef-prepared / plated meals"
    if (preferences.quality >= 60) return "Ready-to-heat trays"
    if (preferences.quality >= 40) return "Bulk groceries and fresh produce"
    return "Shelf-stable pantry items"
  }, [preferences.quality])

  const radiusLabel = useMemo(() => {
    if (preferences.preferredRadius <= 5) return "Hyper local partners only"
    if (preferences.preferredRadius <= 15) return "City-wide partnerships"
    return "Regional partnerships welcome"
  }, [preferences.preferredRadius])

  return (
    <Layout>
      <div className="space-y-6">
        <div className="bg-card border border-border rounded-2xl p-6 flex flex-col gap-3">
          <div className="flex items-center gap-3">
            <Utensils className="w-5 h-5 text-primary" />
            <div>
              <h1 className="text-3xl font-bold text-card-foreground">Organization Preferences</h1>
              <p className="text-sm text-muted-foreground">Describe the meals, cuisines, and logistics your organization needs so we can make the best matches.</p>
            </div>
          </div>
          {lastSaved && (
            <p className="text-xs text-muted-foreground">Last saved {lastSaved.toLocaleString()}</p>
          )}
        </div>

        <form onSubmit={handleSubmit}>
          <div className="grid gap-6 lg:grid-cols-[2fr,1fr]">
            <div className="space-y-6">
              <section className="bg-card border border-border rounded-2xl p-6 space-y-4">
                <div>
                  <h2 className="text-xl font-semibold text-card-foreground">Organization profile</h2>
                  <p className="text-sm text-muted-foreground">Basic information about your nonprofit or food access program.</p>
                </div>

                <div className="grid gap-4 md:grid-cols-2">
                  <div>
                    <Label htmlFor="orgName">Organization name</Label>
                    <Input id="orgName" value={preferences.orgName} onChange={handleInputChange("orgName")} placeholder="Community Food Network" />
                  </div>
                  <div>
                    <Label htmlFor="contactName">Primary contact</Label>
                    <Input id="contactName" value={preferences.contactName} onChange={handleInputChange("contactName")} placeholder="Alex Rivera" />
                  </div>
                  <div>
                    <Label htmlFor="email">Email</Label>
                    <Input type="email" id="email" value={preferences.email} onChange={handleInputChange("email")} placeholder="hello@org.org" />
                  </div>
                  <div>
                    <Label htmlFor="phone">Phone</Label>
                    <Input id="phone" value={preferences.phone} onChange={handleInputChange("phone")} placeholder="(555) 555-1234" />
                  </div>
                </div>

                <div className="grid gap-4 md:grid-cols-2">
                  <div>
                    <Label htmlFor="mission">Mission statement</Label>
                    <Textarea id="mission" value={preferences.mission} onChange={handleInputChange("mission")} rows={4} placeholder="Share how you distribute meals and who you serve." />
                  </div>
                  <div>
                    <Label htmlFor="mealsServed">Meals served / demand</Label>
                    <Textarea id="mealsServed" value={preferences.mealsServed} onChange={handleInputChange("mealsServed")} rows={4} placeholder="Example: Serve 150 dinners Monday-Friday." />
                  </div>
                </div>
              </section>

              <section className="bg-card border border-border rounded-2xl p-6 space-y-5">
                <div>
                  <h2 className="text-xl font-semibold text-card-foreground">Food & cuisine goals</h2>
                  <p className="text-sm text-muted-foreground">Select cuisines and dietary guidelines that best match your community&apos;s needs.</p>
                </div>

                <div className="grid sm:grid-cols-2 gap-3">
                  {cuisineOptions.map((cuisine) => {
                    const isSelected = preferences.cuisines.includes(cuisine)
                    return (
                      <label
                        key={cuisine}
                        className={cn(
                          "flex items-center gap-3 rounded-xl border px-3 py-2 transition-all duration-200 focus-within:ring-2 focus-within:ring-primary/40 hover:-translate-y-0.5 hover:shadow-sm active:scale-[0.98]",
                          isSelected ? "border-primary/70 bg-primary/5 shadow-sm" : "border-border hover:border-border/80",
                        )}
                      >
                        <Checkbox checked={isSelected} onCheckedChange={(checked) => handleCuisineChange(cuisine, checked === true)} />
                        <span className="text-sm text-card-foreground">{cuisine}</span>
                      </label>
                    )
                  })}
                </div>

                <div className="grid gap-4 md:grid-cols-2">
                  <div>
                    <Label htmlFor="cuisineNotes">Cuisine notes</Label>
                    <Textarea id="cuisineNotes" value={preferences.cuisineNotes} onChange={handleInputChange("cuisineNotes")} rows={3} placeholder="Any special requests, spice level preferences, etc." />
                  </div>
                  <div>
                    <Label htmlFor="dietaryNeeds">Dietary or cultural needs</Label>
                    <Textarea id="dietaryNeeds" value={preferences.dietaryNeeds} onChange={handleInputChange("dietaryNeeds")} rows={3} placeholder="Kosher meals on Thursdays, vegetarian trays twice per week, etc." />
                  </div>
                </div>

                <div>
                  <div className="flex items-center justify-between text-sm mb-2">
                    <Label className="text-sm font-medium">Quality & handling expectations</Label>
                    <span className="text-muted-foreground">{preferences.quality}/100</span>
                  </div>
                  <Slider value={[preferences.quality]} min={0} max={100} step={5} onValueChange={(value) => setPreferences((prev) => ({ ...prev, quality: value[0] ?? 0 }))} />
                  <p className="text-xs text-muted-foreground mt-2">{qualityLabel}</p>
                </div>
              </section>

              <section className="bg-card border border-border rounded-2xl p-6 space-y-5">
                <div>
                  <h2 className="text-xl font-semibold text-card-foreground">Location & logistics</h2>
                  <p className="text-sm text-muted-foreground">Tell donors where and how you would like to receive donations.</p>
                </div>

                <div className="grid sm:grid-cols-3 gap-3">
                  {serviceModels.map((option) => (
                    <button
                      key={option.value}
                      type="button"
                      onClick={() => handleServiceModelChange(option.value)}
                      className={cn(
                        "text-left rounded-xl border px-4 py-3 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md active:scale-[0.97]",
                        preferences.serviceModel === option.value ? "border-primary bg-primary/5 text-foreground shadow-sm" : "border-border hover:border-border/80 text-muted-foreground",
                      )}
                    >
                      <p className="text-sm font-semibold">{option.label}</p>
                      <p className="text-xs">{option.description}</p>
                    </button>
                  ))}
                </div>

                <div>
                  <div className="flex items-center justify-between text-sm mb-2">
                    <Label className="text-sm font-medium">Ideal distance from organization</Label>
                    <span className="text-muted-foreground">{preferences.preferredRadius} miles</span>
                  </div>
                  <Slider value={[preferences.preferredRadius]} min={1} max={50} step={1} onValueChange={(value) => setPreferences((prev) => ({ ...prev, preferredRadius: value[0] ?? 1 }))} />
                  <p className="text-xs text-muted-foreground mt-2">{radiusLabel}</p>
                </div>

                <div className="grid gap-4 md:grid-cols-2">
                  <div>
                    <Label htmlFor="preferredLocations">Neighborhood focus</Label>
                    <Textarea id="preferredLocations" value={preferences.preferredLocations} onChange={handleInputChange("preferredLocations")} rows={3} placeholder="Neighborhoods or cities you can regularly reach." />
                  </div>
                  <div>
                    <Label htmlFor="zipCodes">Priority ZIP codes</Label>
                    <Textarea id="zipCodes" value={preferences.zipCodes} onChange={handleInputChange("zipCodes")} rows={3} placeholder="e.g., 94110, 94124, 94607" />
                  </div>
                </div>

                <div>
                  <Label>Preferred donation days</Label>
                  <div className="flex flex-wrap gap-2 mt-2">
                    {dayOptions.map((day) => (
                      <button
                        key={day}
                        type="button"
                        onClick={() => handleDayToggle(day, !preferences.days.includes(day))}
                        className={cn(
                          "px-3 py-1.5 rounded-full text-sm border transition-all duration-200 hover:-translate-y-0.5 active:scale-95",
                          preferences.days.includes(day)
                            ? "bg-primary text-primary-foreground border-primary shadow-sm"
                            : "border-border text-muted-foreground hover:border-border/80",
                        )}
                      >
                        {day}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <Label htmlFor="deliveryWindows">Delivery / pickup windows</Label>
                  <Textarea id="deliveryWindows" value={preferences.deliveryWindows} onChange={handleInputChange("deliveryWindows")} rows={3} placeholder="Example: Pickups between 9-11 AM. Deliveries accepted after 2 PM." />
                </div>

                <div>
                  <Label htmlFor="notes">Operational notes</Label>
                  <Textarea id="notes" value={preferences.notes} onChange={handleInputChange("notes")} rows={4} placeholder="Loading dock info, parking instructions, certificates on file, etc." />
                </div>

                <div className="flex flex-wrap gap-3 items-center justify-end pt-2">
                  <Button
                    type="button"
                    variant="ghost"
                    onClick={() => setPreferences(createDefaultState())}
                    className="transition-transform duration-150 hover:-translate-y-0.5 active:scale-95"
                  >
                    Reset form
                  </Button>
                  <Button
                    type="submit"
                    className="gap-2 transition-transform duration-150 hover:-translate-y-0.5 active:scale-95"
                  >
                    <CheckCircle2 className="w-4 h-4" />
                    Save preferences
                  </Button>
                </div>
              </section>
            </div>

            <aside className="bg-card border border-border rounded-2xl p-6 flex flex-col gap-6">
              <div className="flex items-center gap-3">
                <NotebookPen className="w-5 h-5 text-primary" />
                <div>
                  <p className="text-base font-semibold">Matching summary</p>
                  <p className="text-xs text-muted-foreground">We use this profile to recommend restaurants.</p>
                </div>
              </div>

              <div className="space-y-4">
                <div>
                  <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wide">Cuisines</h3>
                  <div className="flex flex-wrap gap-2 mt-2">
                    {preferences.cuisines.length ? preferences.cuisines.map((cuisine) => <Badge key={cuisine} variant="secondary">{cuisine}</Badge>) : <p className="text-xs text-muted-foreground">Select at least one cuisine above.</p>}
                  </div>
                </div>

                <div>
                  <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wide">Service expectations</h3>
                  <div className="mt-2 space-y-1 text-sm">
                    <p className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-chart-2" />
                      {serviceModels.find((model) => model.value === preferences.serviceModel)?.label}
                    </p>
                    <p className="flex items-center gap-2 text-muted-foreground text-xs">
                      <MapPin className="w-4 h-4" />
                      Within {preferences.preferredRadius} miles ({radiusLabel})
                    </p>
                  </div>
                </div>

                <div>
                  <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wide">Availability</h3>
                  <p className="text-sm text-foreground mt-2">{preferences.deliveryWindows}</p>
                  <div className="flex flex-wrap gap-1 mt-2">
                    {preferences.days.map((day) => (
                      <Badge key={day} variant="outline" className="text-xs">
                        {day}
                      </Badge>
                    ))}
                  </div>
                </div>

                <div className="bg-muted/50 rounded-xl p-4 space-y-2 text-sm">
                  <p className="font-semibold text-foreground">Quick snapshot</p>
                  <ul className="text-muted-foreground space-y-1 text-sm">
                    <li>{preferences.mealsServed}</li>
                    <li>Quality target: {qualityLabel}</li>
                    <li>Focus areas: {preferences.preferredLocations}</li>
                  </ul>
                </div>

                <div className="text-xs text-muted-foreground">
                  Need additional fields? Let us know which metrics matter for your intake workflow and we&apos;ll add them here.
                </div>
              </div>
            </aside>
          </div>
        </form>
      </div>
    </Layout>
  )
}
