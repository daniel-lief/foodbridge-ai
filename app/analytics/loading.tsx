import { Spinner } from "@/components/ui/spinner"

export default function Loading() {
  return (
    <div className="flex h-full min-h-[300px] w-full items-center justify-center">
      <div className="flex flex-col items-center gap-2 text-muted-foreground">
        <Spinner className="h-8 w-8 text-primary" />
        <p className="text-sm font-medium text-foreground">Crunching latest analytics...</p>
      </div>
    </div>
  )
}
