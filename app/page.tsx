import { UrlShortenerForm } from "@/components/url-shortener-form"
import { Link2 } from "lucide-react"
import Link from "next/link"
import { Button } from "@/components/ui/button"

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-cyan-50 to-background">
      <header className="border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Link2 className="h-6 w-6 text-blue-600" />
            <h1 className="text-xl font-semibold">ShortLink</h1>
          </div>
          <nav className="flex gap-2">
            <Button variant="ghost" asChild>
              <Link href="/dashboard">Dashboard</Link>
            </Button>
            <Button variant="ghost" asChild>
              <Link href="/analytics">Analytics</Link>
            </Button>
          </nav>
        </div>
      </header>

      <main className="container mx-auto px-4 py-16">
        <div className="text-center mb-12 space-y-4">
          <h2 className="text-4xl md:text-5xl font-bold text-balance bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent">
            Shorten Your Links, Amplify Your Reach
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-balance">
            Create short, memorable links in seconds. Track clicks, analyze performance, and share with confidence.
          </p>
        </div>

        <UrlShortenerForm />

        <div className="mt-16 grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
          <div className="text-center space-y-2">
            <div className="h-12 w-12 rounded-lg bg-blue-100 flex items-center justify-center mx-auto">
              <Link2 className="h-6 w-6 text-blue-600" />
            </div>
            <h3 className="font-semibold">Instant Shortening</h3>
            <p className="text-sm text-muted-foreground text-balance">
              Generate short links instantly with our fast and reliable service
            </p>
          </div>
          <div className="text-center space-y-2">
            <div className="h-12 w-12 rounded-lg bg-cyan-100 flex items-center justify-center mx-auto">
              <svg className="h-6 w-6 text-cyan-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"
                />
              </svg>
            </div>
            <h3 className="font-semibold">Track Analytics</h3>
            <p className="text-sm text-muted-foreground text-balance">
              Monitor clicks and engagement with detailed analytics
            </p>
          </div>
          <div className="text-center space-y-2">
            <div className="h-12 w-12 rounded-lg bg-indigo-100 flex items-center justify-center mx-auto">
              <svg className="h-6 w-6 text-indigo-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
                />
              </svg>
            </div>
            <h3 className="font-semibold">Secure & Reliable</h3>
            <p className="text-sm text-muted-foreground text-balance">Your links are safe and accessible 24/7</p>
          </div>
        </div>
      </main>
    </div>
  )
}
