import { type NextRequest, NextResponse } from "next/server"
import { getShortLink, deleteShortLink } from "@/lib/storage"

export async function GET(request: NextRequest, { params }: { params: Promise<{ shortCode: string }> }) {
  try {
    const { shortCode } = await params
    const link = getShortLink(shortCode)

    if (!link) {
      return NextResponse.json({ error: "Short link not found" }, { status: 404 })
    }

    return NextResponse.json({ link })
  } catch (error) {
    console.error("[v0] Error fetching link:", error)
    return NextResponse.json({ error: "Failed to fetch link" }, { status: 500 })
  }
}

export async function DELETE(request: NextRequest, { params }: { params: Promise<{ shortCode: string }> }) {
  try {
    const { shortCode } = await params
    const deleted = deleteShortLink(shortCode)

    if (!deleted) {
      return NextResponse.json({ error: "Short link not found" }, { status: 404 })
    }

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error("[v0] Error deleting link:", error)
    return NextResponse.json({ error: "Failed to delete link" }, { status: 500 })
  }
}
