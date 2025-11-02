import { type NextRequest, NextResponse } from "next/server"
import { createShortLink } from "@/lib/storage"

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { url } = body

    // Basic validation
    if (!url || typeof url !== "string") {
      return NextResponse.json({ error: "Please provide a valid URL" }, { status: 400 })
    }

    // Make sure it's actually a valid URL
    let validatedUrl: URL
    try {
      validatedUrl = new URL(url)
    } catch {
      return NextResponse.json(
        { error: "That doesn't look like a valid URL. Make sure it starts with http:// or https://" },
        { status: 400 },
      )
    }

    // Only allow http and https protocols for security
    if (validatedUrl.protocol !== "http:" && validatedUrl.protocol !== "https:") {
      return NextResponse.json({ error: "Only HTTP and HTTPS URLs are supported" }, { status: 400 })
    }

    // Create the short link
    const shortLink = createShortLink(url)
    const baseUrl = request.nextUrl.origin

    return NextResponse.json({
      shortUrl: `${baseUrl}/${shortLink.shortCode}`,
      shortCode: shortLink.shortCode,
      originalUrl: shortLink.originalUrl,
      createdAt: shortLink.createdAt,
    })
  } catch (error) {
    console.error("Error creating short link:", error)
    return NextResponse.json({ error: "Something went wrong. Please try again." }, { status: 500 })
  }
}
