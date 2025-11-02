"use client"

import { useState } from "react"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Copy, ExternalLink, Trash2, Check } from "lucide-react"
import type { ShortLink } from "@/lib/storage"
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog"

interface LinksTableProps {
  initialLinks: ShortLink[]
}

export function LinksTable({ initialLinks }: LinksTableProps) {
  const [links, setLinks] = useState(initialLinks)
  const [copiedCode, setCopiedCode] = useState<string | null>(null)
  const [deleteCode, setDeleteCode] = useState<string | null>(null)

  const copyToClipboard = async (shortUrl: string, shortCode: string) => {
    await navigator.clipboard.writeText(shortUrl)
    setCopiedCode(shortCode)
    setTimeout(() => setCopiedCode(null), 2000)
  }

  const handleDelete = async (shortCode: string) => {
    try {
      const response = await fetch(`/api/links/${shortCode}`, {
        method: "DELETE",
      })

      if (response.ok) {
        setLinks(links.filter((link) => link.shortCode !== shortCode))
        setDeleteCode(null)
      }
    } catch (error) {
      console.error("[v0] Error deleting link:", error)
    }
  }

  const formatDate = (date: Date) => {
    return new Date(date).toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    })
  }

  return (
    <>
      <div className="rounded-md border">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Short Code</TableHead>
              <TableHead>Original URL</TableHead>
              <TableHead className="text-center">Clicks</TableHead>
              <TableHead>Created</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {links.length === 0 ? (
              <TableRow>
                <TableCell colSpan={5} className="text-center text-muted-foreground py-8">
                  No links yet. Create your first short link to get started!
                </TableCell>
              </TableRow>
            ) : (
              links.map((link) => (
                <TableRow key={link.shortCode}>
                  <TableCell className="font-mono font-medium">{link.shortCode}</TableCell>
                  <TableCell className="max-w-md truncate" title={link.originalUrl}>
                    {link.originalUrl}
                  </TableCell>
                  <TableCell className="text-center">
                    <Badge variant="secondary">{link.clicks}</Badge>
                  </TableCell>
                  <TableCell className="text-muted-foreground">{formatDate(link.createdAt)}</TableCell>
                  <TableCell className="text-right">
                    <div className="flex justify-end gap-2">
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => copyToClipboard(`${window.location.origin}/${link.shortCode}`, link.shortCode)}
                        title="Copy short URL"
                      >
                        {copiedCode === link.shortCode ? (
                          <Check className="h-4 w-4 text-green-600" />
                        ) : (
                          <Copy className="h-4 w-4" />
                        )}
                      </Button>
                      <Button variant="ghost" size="icon" asChild title="Visit original URL">
                        <a href={link.originalUrl} target="_blank" rel="noopener noreferrer">
                          <ExternalLink className="h-4 w-4" />
                        </a>
                      </Button>
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => setDeleteCode(link.shortCode)}
                        title="Delete link"
                      >
                        <Trash2 className="h-4 w-4 text-destructive" />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </div>

      <AlertDialog open={deleteCode !== null} onOpenChange={() => setDeleteCode(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Are you sure?</AlertDialogTitle>
            <AlertDialogDescription>
              This will permanently delete the short link <span className="font-mono font-semibold">{deleteCode}</span>.
              This action cannot be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction
              onClick={() => deleteCode && handleDelete(deleteCode)}
              className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
            >
              Delete
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  )
}
