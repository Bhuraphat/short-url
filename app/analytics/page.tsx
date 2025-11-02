import { getAllLinks } from "@/lib/storage"
import { AnalyticsOverview } from "@/components/analytics-overview"
import { Button } from "@/components/ui/button"
import { Link2, ArrowLeft } from "lucide-react"
import Link from "next/link"

export default function AnalyticsPage() {
  const links = getAllLinks()

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Button variant="ghost" size="icon" asChild>
              <Link href="/">
                <ArrowLeft className="h-4 w-4" />
              </Link>
            </Button>
            <div className="flex items-center gap-2">
              <Link2 className="h-6 w-6 text-primary" />
              <h1 className="text-xl font-semibold">ShortLink Analytics</h1>
            </div>
          </div>
          <nav className="flex gap-2">
            <Button variant="ghost" asChild>
              <Link href="/dashboard">Dashboard</Link>
            </Button>
          </nav>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h2 className="text-3xl font-bold mb-2">Analytics Overview</h2>
          <p className="text-muted-foreground">Track the performance of your shortened links</p>
        </div>

        <AnalyticsOverview links={links} />
      </main>
    </div>
  )
}
