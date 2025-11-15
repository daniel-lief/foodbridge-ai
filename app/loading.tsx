import { Spinner } from "@/components/ui/spinner"

export default function GlobalLoading() {
  return (
    <div className="flex h-screen w-full items-center justify-center bg-background">
      <div className="flex flex-col items-center gap-3 text-muted-foreground">
        <Spinner className="h-10 w-10 text-primary" />
        <p className="text-sm font-medium text-foreground">Loading your FoodBridge experience...</p>
      </div>
    </div>
  )
}


