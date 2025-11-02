// Simple in-memory storage for our short links
// TODO: Replace with a real database (Postgres, MongoDB, etc.) in production
export interface ShortLink {
  id: string
  shortCode: string
  originalUrl: string
  createdAt: Date
  clicks: number
  lastClickedAt?: Date
}

// Using a Map for fast lookups by short code
// This will reset when the server restarts, but it's fine for a demo
const linksStore = new Map<string, ShortLink>()

// Generate a random 6-character code for the short URL
// Using alphanumeric characters to keep it URL-safe
export function generateShortCode(): string {
  const characters = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789"
  let code = ""

  // Build a 6-character string
  for (let i = 0; i < 6; i++) {
    const randomIndex = Math.floor(Math.random() * characters.length)
    code += characters[randomIndex]
  }

  // In a real app, we'd check if this code already exists and regenerate if needed
  return code
}

export function createShortLink(originalUrl: string): ShortLink {
  const code = generateShortCode()

  const newLink: ShortLink = {
    id: crypto.randomUUID(),
    shortCode: code,
    originalUrl: originalUrl,
    createdAt: new Date(),
    clicks: 0,
  }

  linksStore.set(code, newLink)
  return newLink
}

export function getShortLink(shortCode: string): ShortLink | undefined {
  return linksStore.get(shortCode)
}

// Track when someone clicks on a short link
export function incrementClicks(shortCode: string): void {
  const link = linksStore.get(shortCode)

  if (link) {
    link.clicks++
    link.lastClickedAt = new Date()
  }
}

// Get all links, sorted by newest first
export function getAllLinks(): ShortLink[] {
  const allLinks = Array.from(linksStore.values())

  // Sort by creation date, newest first
  return allLinks.sort((a, b) => {
    return b.createdAt.getTime() - a.createdAt.getTime()
  })
}

export function deleteShortLink(shortCode: string): boolean {
  return linksStore.delete(shortCode)
}
