"use client"

import { Suspense, useEffect, useState } from "react"
import { useRouter, useSearchParams } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { fetchDocumentById, type Seafarer } from "@/services/payload-api"
import AdminLayout from "@/components/admin/layout"
import { Pencil, ArrowLeft, Download, CheckCircle, AlertTriangle, XCircle } from "lucide-react"
import { Skeleton } from "@/components/ui/skeleton"
import { Badge } from "@/components/ui/badge"
import { handleDownloadPDF, type ShipData } from "@/utils/pdf-generator"

function ViewDocumentContent() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const id = searchParams.get("id")

  const [loading, setLoading] = useState(true)
  const [downloading, setDownloading] = useState(false)
  const [error, setError] = useState("")
  const [document, setDocument] = useState<Seafarer | null>(null)

  useEffect(() => {
    const fetchDocument = async () => {
      if (!id) {
        router.push("/admin/documents/manage")
        return
      }

      try {
        // Use fetchDocumentById for admin panel
        const doc = await fetchDocumentById(id)
        setDocument(doc)
      } catch (err) {
        console.error("Error fetching document:", err)
        setError("Failed to load document. Please try again.")
      } finally {
        setLoading(false)
      }
    }

    fetchDocument()
  }, [id, router])

  const handleDownload = async () => {
    if (!document) return

    setDownloading(true)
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
      setDownloading(false)
    }
  }

  if (loading) {
    return (
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row gap-4">
          <Skeleton className="h-10 w-32" />
          <Skeleton className="h-10 w-32" />
        </div>
        <Skeleton className="h-64" />
        <Skeleton className="h-64" />
      </div>
    )
  }

  if (!document) {
    return (
      <div className="text-center py-12">
        <div className="max-w-md mx-auto">
          <XCircle className="h-16 w-16 text-red-500 mx-auto mb-4" />
          <h1 className="text-2xl font-bold mb-4">Document Not Found</h1>
          <p className="text-muted-foreground mb-6">
            The document you're looking for doesn't exist or has been removed.
          </p>
          <Button onClick={() => router.push("/admin/documents/manage")} className="w-full sm:w-auto">
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Documents
          </Button>
        </div>
      </div>
    )
  }

  const formatDate = (dateString: string) => {
    const date = new Date(dateString)
    return date.toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    })
  }

  const getDocumentStatus = () => {
    const today = new Date()
    const expiryDate = new Date(document.securityEndDate)
    const daysUntilExpiry = Math.ceil((expiryDate.getTime() - today.getTime()) / (1000 * 60 * 60 * 24))

    if (daysUntilExpiry < 0) {
      return {
        status: "Expired",
        color: "destructive",
        icon: XCircle,
        message: `Expired ${Math.abs(daysUntilExpiry)} days ago`,
      }
    } else if (daysUntilExpiry <= 30) {
      return {
        status: "Expiring Soon",
        color: "secondary",
        icon: AlertTriangle,
        message: `Expires in ${daysUntilExpiry} days`,
      }
    } else {
      return {
        status: "Active",
        color: "default",
        icon: CheckCircle,
        message: `Valid for ${daysUntilExpiry} days`,
      }
    }
  }

  const documentStatus = getDocumentStatus()

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold">Document Details</h1>
          <p className="text-muted-foreground mt-1">View complete ship certification information</p>
        </div>
        <div className="flex flex-col sm:flex-row gap-2">
          <Button variant="outline" onClick={() => router.push("/admin/documents/manage")} className="w-full sm:w-auto">
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back
          </Button>
          <Button onClick={handleDownload} disabled={downloading} className="w-full sm:w-auto">
            {downloading ? (
              <div className="animate-spin rounded-full h-4 w-4 border-2 border-white border-t-transparent mr-2" />
            ) : (
              <Download className="h-4 w-4 mr-2" />
            )}
            {downloading ? "Generating..." : "Download PDF"}
          </Button>
          <Button onClick={() => router.push(`/admin/documents/edit?id=${document.id}`)} className="w-full sm:w-auto">
            <Pencil className="h-4 w-4 mr-2" />
            Edit
          </Button>
        </div>
      </div>

      {/* Status Banner */}
      <Card className="border-l-4 border-l-blue-500 bg-gradient-to-r from-blue-50 to-transparent">
        <CardContent className="pt-6">
          <div className="flex flex-col sm:flex-row sm:items-center gap-4">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-full bg-blue-100">
                <documentStatus.icon className="h-5 w-5 text-blue-600" />
              </div>
              <div>
                <Badge variant={documentStatus.color as any} className="mb-1">
                  {documentStatus.status}
                </Badge>
                <p className="text-sm text-muted-foreground">{documentStatus.message}</p>
              </div>
            </div>
            <div className="text-sm text-muted-foreground">
              Document No: <span className="font-mono font-medium">{document.documentNo}</span>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Ship Information */}
      <Card className="overflow-hidden">
        <CardHeader className="bg-gradient-to-r from-slate-50 to-slate-100">
          <CardTitle className="flex items-center gap-2">
            <div className="p-2 rounded-lg bg-blue-100">
              <svg className="h-5 w-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"
                />
              </svg>
            </div>
            Ship Information
          </CardTitle>
        </CardHeader>
        <CardContent className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { label: "Ship Name", value: document.shipName },
              { label: "Ship Owner", value: document.shipOwner },
              { label: "Ship IMO", value: document.shipIMO },
              { label: "Ship GRT", value: document.shipGRT },
              { label: "Gross Tonnage", value: document.grossTonnage },
              { label: "Call Sign", value: document.callSign },
            ].map((item, index) => (
              <div key={index} className="space-y-2">
                <h3 className="text-sm font-medium text-muted-foreground uppercase tracking-wide">{item.label}</h3>
                <p className="text-base font-medium">{item.value}</p>
              </div>
            ))}
            <div className="space-y-2 md:col-span-2 lg:col-span-3">
              <h3 className="text-sm font-medium text-muted-foreground uppercase tracking-wide">Port Registry</h3>
              <p className="text-base font-medium">{document.portRegistry}</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Security Information */}
      <Card className="overflow-hidden">
        <CardHeader className="bg-gradient-to-r from-green-50 to-green-100">
          <CardTitle className="flex items-center gap-2">
            <div className="p-2 rounded-lg bg-green-100">
              <svg className="h-5 w-5 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
                />
              </svg>
            </div>
            Security & Certification
          </CardTitle>
        </CardHeader>
        <CardContent className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[
              { label: "Security Start Date", value: formatDate(document.securityStartDate) },
              { label: "Security End Date", value: formatDate(document.securityEndDate) },
              { label: "Date NR Entry", value: formatDate(document.dateNREntry) },
            ].map((item, index) => (
              <div key={index} className="space-y-2">
                <h3 className="text-sm font-medium text-muted-foreground uppercase tracking-wide">{item.label}</h3>
                <p className="text-base font-medium">{item.value}</p>
              </div>
            ))}
            <div className="space-y-2 md:col-span-2">
              <h3 className="text-sm font-medium text-muted-foreground uppercase tracking-wide">Insurer Address</h3>
              <p className="text-base font-medium">{document.insurerAddress}</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Additional Documents */}
      {document.additionalDocs && document.additionalDocs.length > 0 && (
        <Card className="overflow-hidden">
          <CardHeader className="bg-gradient-to-r from-purple-50 to-purple-100">
            <CardTitle className="flex items-center gap-2">
              <div className="p-2 rounded-lg bg-purple-100">
                <svg className="h-5 w-5 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                  />
                </svg>
              </div>
              Additional Documents
            </CardTitle>
          </CardHeader>
          <CardContent className="p-0">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-slate-50">
                  <tr>
                    <th className="text-left py-4 px-6 font-medium text-muted-foreground">#</th>
                    <th className="text-left py-4 px-6 font-medium text-muted-foreground">Document Type</th>
                    <th className="text-left py-4 px-6 font-medium text-muted-foreground">Document Name</th>
                  </tr>
                </thead>
                <tbody>
                  {document.additionalDocs.map((doc, index) => (
                    <tr key={index} className="border-b hover:bg-slate-50 transition-colors">
                      <td className="py-4 px-6 text-sm font-medium text-muted-foreground">{index + 1}</td>
                      <td className="py-4 px-6 font-medium">{doc.docNo}</td>
                      <td className="py-4 px-6">{doc.docName}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  )
}

export default function ViewDocumentPage() {
  return (
    <AdminLayout>
      <Suspense
        fallback={
          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row gap-4">
              <Skeleton className="h-10 w-32" />
              <Skeleton className="h-10 w-32" />
            </div>
            <Skeleton className="h-64" />
            <Skeleton className="h-64" />
          </div>
        }
      >
        <ViewDocumentContent />
      </Suspense>
    </AdminLayout>
  )
}
