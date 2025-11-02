"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Copy, Check, Link2 } from "lucide-react"

interface ShortenedLink {
  shortUrl: string
  shortCode: string
  originalUrl: string
}

export function UrlShortenerForm() {
  const [url, setUrl] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const [shortenedLink, setShortenedLink] = useState<ShortenedLink | null>(null)
  const [isCopied, setIsCopied] = useState(false)
  const [errorMessage, setErrorMessage] = useState("")

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    // Reset previous state
    setIsLoading(true)
    setErrorMessage("")
    setShortenedLink(null)

    try {
      const response = await fetch("/api/shorten", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ url }),
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.error || "Failed to shorten URL")
      }

      // Success! Show the result with custom domain
      const customShortUrl = `${window.location.origin}/${data.shortCode}`
      setShortenedLink({
        ...data,
        shortUrl: customShortUrl,
      })
      setUrl("") // Clear the input
    } catch (err) {
      // Show error message to user
      const message = err instanceof Error ? err.message : "Something went wrong. Please try again."
      setErrorMessage(message)
    } finally {
      setIsLoading(false)
    }
  }

  const handleCopy = async () => {
    if (!shortenedLink) return

    try {
      await navigator.clipboard.writeText(shortenedLink.shortUrl)
      setIsCopied(true)

      // Reset the copied state after 2 seconds
      setTimeout(() => {
        setIsCopied(false)
      }, 2000)
    } catch (err) {
      console.error("Failed to copy:", err)
    }
  }

  return (
    <div className="w-full max-w-2xl mx-auto space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Link2 className="h-5 w-5 text-blue-600" />
            Shorten Your URL
          </CardTitle>
          <CardDescription>Enter a long URL to get a short, shareable link</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="flex gap-2">
              <Input
                type="url"
                placeholder="https://example.com/very-long-url"
                value={url}
                onChange={(e) => setUrl(e.target.value)}
                required
                className="flex-1"
                disabled={isLoading}
              />
              <Button type="submit" disabled={isLoading}>
                {isLoading ? "Shortening..." : "Shorten"}
              </Button>
            </div>

            {errorMessage && <p className="text-sm text-destructive">{errorMessage}</p>}
          </form>
        </CardContent>
      </Card>

      {shortenedLink && (
        <Card className="border-blue-200 bg-blue-50">
          <CardHeader>
            <CardTitle className="text-lg">Your Short Link</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center gap-2">
              <Input value={shortenedLink.shortUrl} readOnly className="flex-1 font-mono text-sm" />
              <Button
                variant="outline"
                size="icon"
                onClick={handleCopy}
                title={isCopied ? "Copied!" : "Copy to clipboard"}
              >
                {isCopied ? <Check className="h-4 w-4 text-green-600" /> : <Copy className="h-4 w-4" />}
              </Button>
            </div>

            <div className="text-sm text-muted-foreground">
              <p className="text-balance">
                Original: <span className="break-all">{shortenedLink.originalUrl}</span>
              </p>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
