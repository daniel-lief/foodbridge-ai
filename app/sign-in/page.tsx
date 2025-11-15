"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import Image from "next/image"

const DEMO_EMAIL = "test@gmail.com"
const DEMO_PASSWORD = "hackwithclaude"

export default function SignInPage() {
  const router = useRouter()
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [error, setError] = useState("")
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setError("")
    setIsSubmitting(true)

    setTimeout(() => {
      if (email.trim().toLowerCase() === DEMO_EMAIL && password === DEMO_PASSWORD) {
        router.push("/dashboard")
      } else {
        setError("Incorrect email or password. Try demo credentials: test@gmail.com / test")
        setIsSubmitting(false)
      }
    }, 700)
  }

  return (
    <div className="min-h-screen bg-background flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-md bg-card border border-border rounded-2xl shadow-sm p-8 space-y-6">
        <div className="space-y-2 text-center">
          <Image src="/logo.svg" alt="FoodBridge logo" width={48} height={48} className="mx-auto" priority />
          <h1 className="text-2xl font-bold text-card-foreground">Sign in to FoodBridge</h1>
          <p className="text-sm text-muted-foreground">Use the demo credentials to access your dashboard.</p>
        </div>

        <form className="space-y-4" onSubmit={handleSubmit}>
          <div className="space-y-2">
            <label htmlFor="email" className="text-sm font-medium text-foreground">
              Email
            </label>
            <Input
              id="email"
              type="email"
              placeholder="you@example.org"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              required
            />
          </div>

          <div className="space-y-2">
            <label htmlFor="password" className="text-sm font-medium text-foreground">
              Password
            </label>
            <Input
              id="password"
              type="password"
              placeholder="Enter password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              required
            />
          </div>

          {error && <p className="text-sm text-destructive">{error}</p>}

          <Button type="submit" disabled={isSubmitting} className="w-full">
            {isSubmitting ? "Signing in..." : "Sign in"}
          </Button>
        </form>

        <p className="text-xs text-muted-foreground text-center">
          By continuing you agree to our{" "}
          <Link href="#" className="text-foreground font-medium hover:underline">
            terms
          </Link>{" "}
          and{" "}
          <Link href="#" className="text-foreground font-medium hover:underline">
            privacy policy
          </Link>
          .
        </p>
      </div>
    </div>
  )
}


