import { NextResponse } from "next/server"
import { getAllLinks } from "@/lib/storage"

export async function GET() {
  try {
    const links = getAllLinks()
    return NextResponse.json({ links })
  } catch (error) {
    console.error("[v0] Error fetching links:", error)
    return NextResponse.json({ error: "Failed to fetch links" }, { status: 500 })
  }
}
