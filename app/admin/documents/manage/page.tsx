"use client"

import type React from "react"

import { Suspense, useEffect, useState } from "react"
import Link from "next/link"
import { useRouter, useSearchParams } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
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
import { fetchDocuments, deleteDocument, searchDocuments, type Seafarer } from "@/services/payload-api"
import AdminLayout from "@/components/admin/layout"
import { Pencil, Trash2, Eye, Search, Plus, Download } from 'lucide-react'
import { Skeleton } from "@/components/ui/skeleton"
import { handleDownloadPDF, type ShipData } from "@/utils/pdf-generator"

function ManageDocumentsContent() {
  const [documents, setDocuments] = useState<Seafarer[]>([])
  const [loading, setLoading] = useState(true)
  const [searchQuery, setSearchQuery] = useState("")
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false)
  const [documentToDelete, setDocumentToDelete] = useState<string | null>(null)
  const [downloadingId, setDownloadingId] = useState<string | null>(null)
  const [error, setError] = useState<string>("")
  const router = useRouter()
  const searchParams = useSearchParams()

  useEffect(() => {
    const query = searchParams.get("search") || ""
    setSearchQuery(query)

    const loadDocuments = async () => {
      setLoading(true)
      setError("")
      try {
        let docs
        if (query) {
          console.log("[v0] Searching documents:", query)
          docs = await searchDocuments(query)
        } else {
          console.log("[v0] Fetching all documents")
          docs = await fetchDocuments()
        }
        setDocuments(docs)
        console.log("[v0] Documents loaded:", docs.length)
      } catch (error) {
        console.error("[v0] Error loading documents:", error)
        setError(error instanceof Error ? error.message : "Failed to load documents")
        setDocuments([])
      } finally {
        setLoading(false)
      }
    }

    loadDocuments()
  }, [searchParams])

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    router.push(`/admin/documents/manage?search=${encodeURIComponent(searchQuery)}`)
  }

  const handleDeleteClick = (id: string) => {
    setDocumentToDelete(id)
    setDeleteDialogOpen(true)
  }

  const confirmDelete = async () => {
    if (documentToDelete) {
      try {
        console.log("[v0] Deleting document:", documentToDelete)
        await deleteDocument(documentToDelete)
        setDocuments(documents.filter((doc) => doc.id !== documentToDelete))
        console.log("[v0] Document deleted successfully")
      } catch (error) {
        console.error("[v0] Error deleting document:", error)
        setError(error instanceof Error ? error.message : "Failed to delete document")
      }
      setDeleteDialogOpen(false)
      setDocumentToDelete(null)
    }
  }

  const handleDownload = async (document: Seafarer) => {
    setDownloadingId(document.id)
    try {
      const shipData: ShipData = {
        id: document.id,
        documentNo: document.documentNo,
        shipName: document.shipName,
        shipOwner: document.shipOwner,
        shipIMO: document.shipIMO,
        shipGRT: document.shipGRT,
        grossTonnage: document.grossTonnage,
        callSign: document.callSign,
        portRegistry: document.portRegistry,
        securityStartDate: document.securityStartDate,
        securityEndDate: document.securityEndDate,
        insurerAddress: document.insurerAddress,
        dateNREntry: document.dateNREntry,
        additionalDocs: document.additionalDocs,
      }
      await handleDownloadPDF(shipData)
    } catch (error) {
      console.error("Error downloading document:", error)
    } finally {
      setDownloadingId(null)
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <h1 className="text-3xl font-bold">Manage Documents</h1>
        <Button asChild>
          <Link href="/admin/documents/add">
            <Plus className="mr-2 h-4 w-4" /> Add New Document
          </Link>
        </Button>
      </div>

      {error && (
        <Card className="border-red-200 bg-red-50">
          <CardContent className="pt-6">
            <div className="text-red-600 text-sm">
              <strong>Error:</strong> {error}
            </div>
          </CardContent>
        </Card>
      )}

      <Card>
        <CardHeader>
          <CardTitle>Search Documents</CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSearch} className="flex gap-2">
            <Input
              placeholder="Search by document number or ship name"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="flex-1"
            />
            <Button type="submit">
              <Search className="h-4 w-4 mr-2" /> Search
            </Button>
          </form>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Documents</CardTitle>
        </CardHeader>
        <CardContent>
          {loading ? (
            <div className="text-center py-4">Loading documents...</div>
          ) : documents.length > 0 ? (
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b">
                    <th className="text-left py-3 px-4">Document No</th>
                    <th className="text-left py-3 px-4">Ship Name</th>
                    <th className="text-left py-3 px-4">Ship Owner</th>
                    <th className="text-left py-3 px-4">Security End Date</th>
                    <th className="text-left py-3 px-4">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {documents.map((doc) => (
                    <tr key={doc.id} className="border-b">
                      <td className="py-3 px-4">{doc.documentNo}</td>
                      <td className="py-3 px-4">{doc.shipName}</td>
                      <td className="py-3 px-4">{doc.shipOwner}</td>
                      <td className="py-3 px-4">{new Date(doc.securityEndDate).toLocaleDateString()}</td>
                      <td className="py-3 px-4">
                        <div className="flex gap-2">
                          <Button variant="outline" size="icon" asChild>
                            <Link href={`/admin/documents/view?id=${doc.id}`}>
                              <Eye className="h-4 w-4" />
                            </Link>
                          </Button>
                          <Button variant="outline" size="icon" asChild>
                            <Link href={`/admin/documents/edit?id=${doc.id}`}>
                              <Pencil className="h-4 w-4" />
                            </Link>
                          </Button>
                          <Button
                            variant="outline"
                            size="icon"
                            onClick={() => handleDownload(doc)}
                            disabled={downloadingId === doc.id}
                            title="Download PDF Certificate"
                          >
                            {downloadingId === doc.id ? (
                              <div className="animate-spin rounded-full h-4 w-4 border-2 border-gray-300 border-t-gray-600" />
                            ) : (
                              <Download className="h-4 w-4" />
                            )}
                          </Button>
                          <Button variant="outline" size="icon" onClick={() => handleDeleteClick(doc.id)}>
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <div className="text-center py-4">No documents found</div>
          )}
        </CardContent>
      </Card>

      <AlertDialog open={deleteDialogOpen} onOpenChange={setDeleteDialogOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Are you sure?</AlertDialogTitle>
            <AlertDialogDescription>
              This action cannot be undone. This will permanently delete the document.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction onClick={confirmDelete}>Delete</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  )
}

export default function ManageDocumentsPage() {
  return (
    <AdminLayout>
      <Suspense
        fallback={
          <div className="space-y-6">
            <Skeleton className="h-10 w-64" />
            <Skeleton className="h-32" />
            <Skeleton className="h-64" />
          </div>
        }
      >
        <ManageDocumentsContent />
      </Suspense>
    </AdminLayout>
  )
}
