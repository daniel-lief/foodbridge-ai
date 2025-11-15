 "use client"

import { MapPin, TrendingUp, Users } from 'lucide-react'
import { useEffect, useRef, useState } from "react"
import { cn } from "@/lib/utils"
import List01 from "./list-01"
import List02 from "./list-02"
import List03 from "./list-03"

const generationSteps = [
  { label: "Scanning local kitchens for surplus", accent: "Cuisine profiles synced" },
  { label: "Ranking match scores", accent: "Evaluating distance + dietary needs" },
  { label: "Coordinating pickup logistics", accent: "Finding available drivers" },
  { label: "Finalizing recommendations", accent: "Prepping outreach summary" },
]

export default function Content() {
  const [showRecommendations, setShowRecommendations] = useState(false)
  const [isGenerating, setIsGenerating] = useState(false)
  const [currentStep, setCurrentStep] = useState(0)
  const hasGeneratedKey = "foodbridge-recs-generated"
  const generateTimeout = useRef<NodeJS.Timeout | null>(null)
  const intervalRef = useRef<NodeJS.Timeout | null>(null)

  useEffect(() => {
    if (typeof window === "undefined") return
    const alreadyGenerated = window.localStorage.getItem(hasGeneratedKey) === "true"
    setShowRecommendations(alreadyGenerated)
  }, [])

  useEffect(() => {
    return () => {
      if (generateTimeout.current) clearTimeout(generateTimeout.current)
      if (intervalRef.current) clearInterval(intervalRef.current)
    }
  }, [])

  const handleGenerate = () => {
    setIsGenerating(true)
    setCurrentStep(0)
    if (intervalRef.current) clearInterval(intervalRef.current)

    intervalRef.current = setInterval(() => {
      setCurrentStep((prev) => (prev + 1) % generationSteps.length)
    }, 900)

    generateTimeout.current = setTimeout(() => {
      if (intervalRef.current) clearInterval(intervalRef.current)
      setIsGenerating(false)
      setShowRecommendations(true)
      if (typeof window !== "undefined") {
        window.localStorage.setItem(hasGeneratedKey, "true")
      }
    }, 3200)
  }

  const renderRecommendationBody = () => {
    if (showRecommendations) {
      return <List01 className="h-full" />
    }

    return (
      <div className="flex flex-col items-center justify-center gap-4 text-center text-sm text-muted-foreground border border-dashed border-border/80 rounded-xl py-10 px-6">
        {isGenerating ? (
          <div className="w-full space-y-4">
            <div className="flex flex-col gap-3 items-center">
              <div className="w-12 h-12 rounded-full border-2 border-border border-t-primary animate-spin" />
              <p className="font-medium text-card-foreground">FoodBridge Agent is generating matches...</p>
            </div>
            <div className="space-y-2 text-left">
              {generationSteps.map((step, index) => (
                <div
                  key={step.label}
                  className={cn(
                    "flex items-center gap-2 rounded-lg px-3 py-2 border text-xs transition-colors",
                    index === currentStep ? "border-primary bg-primary/10 text-primary" : "border-border/40 text-muted-foreground",
                  )}
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-primary" />
                  <div>
                    <p className="font-medium">{step.label}</p>
                    <p className="text-[11px]">{step.accent}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ) : (
          <>
            <p>Ready to discover restaurant donors tailored to your organization?</p>
            <button
              type="button"
              onClick={handleGenerate}
              className="px-4 py-2 rounded-lg bg-primary text-primary-foreground text-sm font-medium hover:bg-primary/90 transition-colors shadow-sm"
            >
              Generate recommendations
            </button>
          </>
        )}
      </div>
    )
  }

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-card rounded-xl p-6 flex flex-col border border-border">
          <h2 className="text-lg font-bold text-card-foreground mb-4 text-left flex items-center gap-2">
            <MapPin className="w-3.5 h-3.5 text-foreground" />
            Recommended Restaurants
          </h2>
          <div className="flex-1">{renderRecommendationBody()}</div>
        </div>
        <div className="bg-card rounded-xl p-6 flex flex-col border border-border">
          <h2 className="text-lg font-bold text-card-foreground mb-4 text-left flex items-center gap-2">
            <TrendingUp className="w-3.5 h-3.5 text-foreground" />
            Recent Outreach
          </h2>
          <div className="flex-1">
            <List02 className="h-full" />
          </div>
        </div>
      </div>

      <div className="bg-card rounded-xl p-6 flex flex-col items-start justify-start border border-border">
        <h2 className="text-lg font-bold text-card-foreground mb-4 text-left flex items-center gap-2">
          <Users className="w-3.5 h-3.5 text-foreground" />
          Food Donor Partnerships
        </h2>
        <List03 />
      </div>
    </div>
  )
}
