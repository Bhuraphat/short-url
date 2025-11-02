import { type NextRequest, NextResponse } from "next/server"
import { getShortLink, incrementClicks } from "@/lib/storage"

export async function GET(request: NextRequest, { params }: { params: Promise<{ shortCode: string }> }) {
  try {
    const { shortCode } = await params
    const link = getShortLink(shortCode)

    if (!link) {
      return NextResponse.redirect(new URL("/", request.url))
    }

    // Increment click count
    incrementClicks(shortCode)

    // Redirect to original URL
    return NextResponse.redirect(link.originalUrl)
  } catch (error) {
    console.error("[v0] Error redirecting:", error)
    return NextResponse.redirect(new URL("/", request.url))
  }
}
