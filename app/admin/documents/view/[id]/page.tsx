"use client"

import { useEffect, useState } from "react"
import { useParams, useRouter } from "next/navigation"
import { AdminLayout } from "@/components/admin/layout"
import { Button } from "@/components/ui/button"
import { Card, CardContent,CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { ArrowLeft, Download, Edit, Calendar, Ship, FileText, AlertCircle, FileInput } from "lucide-react"
import { BASE_API_URL } from "@/components/content"
import { toast } from "@/hooks/use-toast"

type AdditionalDoc = {
  docNo: string
  docName: string
  id?: string
}

type Document = {
  id: string
  documentNo: string
  shipName: string
  shipOwner: string
  shipIMO: string
  shipGRT: string
  grossTonnage: string
  callSign: string
  portRegistry: string
  securityStartDate: string
  securityEndDate: string
  insurerAddress: string
  dateNREntry: string
  additionalDocs?: AdditionalDoc[]
  createdAt?: string
  updatedAt?: string
}

export default function ViewDocument() {
  const params = useParams()
  const router = useRouter()
  const [document, setDocument] = useState<Document | null>(null)
  const [loading, setLoading] = useState(true)
  const [pdfLoading, setPdfLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const documentId = params?.id as string

  useEffect(() => {
    if (documentId) {
      fetchDocument()
    }
  }, [documentId])

  const fetchDocument = async () => {
    try {
      setLoading(true)
      const response = await fetch(`${BASE_API_URL}/add-documents/${documentId}`)
      
      if (!response.ok) {
        throw new Error(`Failed to fetch document: ${response.status}`)
      }
      
      const data = await response.json()
      setDocument(data)
    } catch (err) {
      console.error('Error fetching document:', err)
      setError(err instanceof Error ? err.message : 'Failed to fetch document')
    } finally {
      setLoading(false)
    }
  }

  const formatDate = (dateString: string) => {
    if (!dateString) return 'N/A'
    try {
      return new Date(dateString).toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
      })
    } catch {
      return dateString
    }
  }

  const getSecurityStatus = (endDate: string) => {
    if (!endDate) return { status: 'unknown', variant: 'secondary' as const }
    
    const end = new Date(endDate)
    const today = new Date()
    const diffTime = end.getTime() - today.getTime()
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24))
    
    if (diffDays < 0) return { status: 'Expired', variant: 'destructive' as const }
    if (diffDays <= 30) return { status: 'Expiring Soon', variant: 'secondary' as const }
    return { status: 'Active', variant: 'default' as const }
  }

  const generateDocumentContent = (doc: Document) => {
    return `
OCEANIEK BUREAU OF SHIPPING
Document No: ${doc.documentNo || 'N/A'}

SHIP INFORMATION
================
Ship Name: ${doc.shipName || 'N/A'}
Ship Owner: ${doc.shipOwner || 'N/A'}
Ship IMO: ${doc.shipIMO || 'N/A'}
Ship GRT: ${doc.shipGRT || 'N/A'}
Gross Tonnage: ${doc.grossTonnage || 'N/A'}
Call Sign: ${doc.callSign || 'N/A'}
Port of Registry: ${doc.portRegistry || 'N/A'}

SECURITY & DATES
================
Security Start Date: ${formatDate(doc.securityStartDate)}
Security End Date: ${formatDate(doc.securityEndDate)}
Date NR Entry: ${formatDate(doc.dateNREntry)}

INSURER INFORMATION
==================
Insurer Address: ${doc.insurerAddress || 'N/A'}

${doc.additionalDocs && doc.additionalDocs.length > 0 ? `
ADDITIONAL DOCUMENTS
===================
${doc.additionalDocs.map((addDoc, index) => 
  (addDoc.docNo || addDoc.docName) ? `${index + 1}. ${addDoc.docNo} - ${addDoc.docName}` : ''
).filter(Boolean).join('\n')}
` : ''}

Generated on: ${new Date().toLocaleDateString()}
Contact: info@oceaniekbureau.org
    `.trim()
  }

  const handleDownloadPDF = async () => {
    if (typeof window === "undefined" || !document) {
      toast({
        title: "Error!",
        description: "Invalid document",
        variant: "destructive",
      })
      return
    }

    try {
      setPdfLoading(true)
      const doc = document // Use the already fetched document

      try {
        // Import jsPDF dynamically to avoid SSR issues
        const jsPDFModule = await import("jspdf")
        const doc_pdf = new jsPDFModule.default()

        // Set up the document
        const pageWidth = doc_pdf.internal.pageSize.width
        const pageHeight = doc_pdf.internal.pageSize.height

        // Colors matching OBS style
        const primaryNavy = [0, 48, 87] // Dark navy blue
        const goldYellow = [255, 193, 7] // Gold/yellow accent
        const lightGray = [245, 245, 245]
        const darkGray = [64, 64, 64]

        // Add full-width header image
        try {
          const logoUrl = "/image.png"
          doc_pdf.addImage(logoUrl, 'PNG', 0, 0, pageWidth, 40)
        } catch (error) {
          console.log("Header image not found, using colored background")
          // Fallback to colored background if image fails to load
          doc_pdf.setFillColor(primaryNavy[0], primaryNavy[1], primaryNavy[2])
          doc_pdf.rect(0, 0, pageWidth, 60, 'F')
          
          // Yellow accent stripe
          doc_pdf.setFillColor(goldYellow[0], goldYellow[1], goldYellow[2])
          doc_pdf.rect(0, 55, pageWidth, 8, 'F')
          
          // Company name as fallback
          doc_pdf.setFontSize(24)
          doc_pdf.setFont("helvetica", "bold")
          doc_pdf.setTextColor(255, 255, 255)
          doc_pdf.text("OCEANIEK BUREAU OF SHIPPING", pageWidth/2, 30, { align: "center" })
        }

        // Document number in header
        doc_pdf.setFontSize(12)
        doc_pdf.setFont("helvetica", "bold")
        doc_pdf.setTextColor(primaryNavy[0], primaryNavy[1], primaryNavy[2])
        doc_pdf.text(`Document No. ${doc.documentNo || "N/A"}`, 10, 50)

        // Main content area
        let yPos = 60
        const leftMargin = 10
        const rightMargin = pageWidth - 10
        const contentWidth = rightMargin - leftMargin

        // Ship Information Table
        doc_pdf.setFillColor(lightGray[0], lightGray[1], lightGray[2])
        doc_pdf.rect(leftMargin, yPos - 4, contentWidth, 14, 'F')
        
        doc_pdf.setFontSize(12)
        doc_pdf.setFont("helvetica", "bold")
        doc_pdf.setTextColor(0, 0, 0)
        
        // Table headers
        const tableHeaders = [
          "NAME OF SHIP",
          "GROSS TONNAGE", 
          "IMO NUMBER",
          "CALL SIGN",
          "PORT OF REGISTRY",
          "SHIP GRT"
        ]
        
        const colWidth = contentWidth / 6
        tableHeaders.forEach((header, index) => {
          doc_pdf.text(header, leftMargin + (index * colWidth) + 4, yPos + 2, { maxWidth: colWidth - 4 })
        })
        
        yPos += 14
        
        // Table data
        doc_pdf.setFont("helvetica", "normal")
        const tableData = [
          doc.shipName || "N/A",
          doc.grossTonnage || "N/A",
          doc.shipIMO || "N/A", 
          doc.callSign || "N/A",
          doc.portRegistry || "N/A",
          doc.shipGRT || "N/A"
        ]
        
        // Add border around table
        doc_pdf.setDrawColor(darkGray[0], darkGray[1], darkGray[2])
        doc_pdf.setLineWidth(0.5)
        doc_pdf.rect(leftMargin, yPos - 17, contentWidth, 25)
        
        // Vertical lines for table
        for (let i = 1; i < 6; i++) {
          doc_pdf.line(leftMargin + (i * colWidth), yPos - 17, leftMargin + (i * colWidth), yPos + 8)
        }
        
        // Horizontal line separating header and data
        doc_pdf.line(leftMargin, yPos - 5, rightMargin, yPos - 5)
        
        tableData.forEach((data, index) => {
          doc_pdf.text(data, leftMargin + (index * colWidth) + 2, yPos + 2, { maxWidth: colWidth - 4 })
        })
        
        yPos += 25

        // Ship Owner
        doc_pdf.setFont("helvetica", "bold")
        doc_pdf.text("Ship Owner Name:", leftMargin, yPos)
        doc_pdf.setFont("helvetica", "normal") 
        doc_pdf.text(doc.shipOwner || "N/A", leftMargin + 50, yPos)
        yPos += 10

        // Insurer Address
        doc_pdf.setFont("helvetica", "bold")
        doc_pdf.text("Insurer Address:", leftMargin, yPos)
        doc_pdf.setFont("helvetica", "normal")
        if (doc.insurerAddress) {
          const splitAddress = doc_pdf.splitTextToSize(doc.insurerAddress, contentWidth - 50)
          doc_pdf.text(splitAddress, leftMargin + 50, yPos)
          yPos += splitAddress.length * 5 + 5
        } else {
          doc_pdf.text("N/A", leftMargin + 50, yPos)
          yPos += 10
        }

        // Security Dates
        doc_pdf.setFont("helvetica", "bold")
        doc_pdf.text("Security Start Date:", leftMargin, yPos)
        doc_pdf.setFont("helvetica", "normal")
        doc_pdf.text(formatDate(doc.securityStartDate), leftMargin + 50, yPos)
        yPos += 8

        doc_pdf.setFont("helvetica", "bold")
        doc_pdf.text("Security End Date:", leftMargin, yPos)
        doc_pdf.setFont("helvetica", "normal")
        doc_pdf.text(formatDate(doc.securityEndDate), leftMargin + 50, yPos)
        yPos += 8

        doc_pdf.setFont("helvetica", "bold")
        doc_pdf.text("Date of NR Entry:", leftMargin, yPos)
        doc_pdf.setFont("helvetica", "normal")
        doc_pdf.text(formatDate(doc.dateNREntry), leftMargin + 50, yPos)
        yPos += 15

        // Additional Documents Section
        if (doc.additionalDocs && doc.additionalDocs.length > 0) {
          doc_pdf.setFont("helvetica", "bold")
          doc_pdf.setFontSize(12)
          doc_pdf.text("Additional Documents Issued For This Ship:", leftMargin, yPos)
          yPos += 10

          // Table headers for additional docs
          doc_pdf.setFillColor(lightGray[0], lightGray[1], lightGray[2])
          doc_pdf.rect(leftMargin, yPos - 3, contentWidth, 8, 'F')
          doc_pdf.text("Document No.", leftMargin + 5, yPos + 2)
          doc_pdf.text("Document Name", leftMargin + 80, yPos + 2)
          yPos += 8

          // Draw border
          doc_pdf.setDrawColor(darkGray[0], darkGray[1], darkGray[2])
          doc_pdf.rect(leftMargin, yPos - 11, contentWidth, 8)
          doc_pdf.line(leftMargin + 75, yPos - 11, leftMargin + 75, yPos - 3)

          doc_pdf.setFont("helvetica", "normal")
          doc.additionalDocs.forEach((addDoc: AdditionalDoc, index: number) => {
            if (addDoc.docNo || addDoc.docName) {
              // Add row background for alternating colors
              if (index % 2 === 0) {
                doc_pdf.setFillColor(250, 250, 250)
                doc_pdf.rect(leftMargin, yPos - 3, contentWidth, 8, 'F')
              }
              
              doc_pdf.text(`${index + 1}.`, leftMargin + 2, yPos + 2)
              doc_pdf.text(addDoc.docNo || "N/A", leftMargin + 8, yPos + 2)
              doc_pdf.text(addDoc.docName || "N/A", leftMargin + 80, yPos + 2)
              
              // Draw row border
              doc_pdf.setDrawColor(darkGray[0], darkGray[1], darkGray[2])
              doc_pdf.rect(leftMargin, yPos - 3, contentWidth, 8)
              doc_pdf.line(leftMargin + 75, yPos - 3, leftMargin + 75, yPos + 5)
              
              yPos += 8
            }
          })
          yPos += 10
        }

        // Footer contact info
        doc_pdf.setFont("helvetica", "normal")
        doc_pdf.setFontSize(10)
        doc_pdf.setTextColor(darkGray[0], darkGray[1], darkGray[2])
        doc_pdf.text("For more details please email: info@oceaniekbureau.org", leftMargin, yPos)

        // Footer with navy background
        const footerY = pageHeight - 20
        doc_pdf.setFillColor(primaryNavy[0], primaryNavy[1], primaryNavy[2])
        doc_pdf.rect(0, footerY, pageWidth, 25, 'F')

        // Yellow stripe in footer
        doc_pdf.setFillColor(goldYellow[0], goldYellow[1], goldYellow[2])
        doc_pdf.rect(0, footerY, pageWidth, 3, 'F')

        // Footer text
        doc_pdf.setFontSize(8)
        doc_pdf.setTextColor(255, 255, 255)
        doc_pdf.text(
          `Generated on ${new Date().toLocaleDateString()}`,
          leftMargin,
          footerY + 10
        )
        doc_pdf.text(
          "OCEANIEK BUREAU OF SHIPPING",
          pageWidth - 20,
          footerY + 10,
          { align: "right" }
        )

        // Save the PDF
        doc_pdf.save(`${doc.documentNo || doc.id}_certificate.pdf`)
        
        toast({
          title: "Success!",
          description: "Document downloaded successfully.",
        })

      } catch (err) {
        console.error("Error generating PDF:", err)
        toast({
          title: "Error!",
          description: "Failed to generate PDF. Please try again.",
          variant: "destructive",
        })

        // Fallback to text download if PDF generation fails
        const content = generateDocumentContent(doc)
        const blob = new Blob([content], { type: "text/plain;charset=utf-8" })
        const url = window.URL.createObjectURL(blob)
        const a = window.document.createElement("a")
        a.href = url
        a.download = `${(doc.documentNo || doc.id).replace(/[^a-zA-Z0-9]/g, "_")}_certificate.txt`
        window.document.body.appendChild(a)
        a.click()
        window.document.body.removeChild(a)
        window.URL.revokeObjectURL(url)
      }
    } catch (err) {
      console.error("Error downloading document:", err)
      toast({
        title: "Error!",
        description: `Failed to download document: ${err instanceof Error ? err.message : "Unknown error"}`,
        variant: "destructive",
      })
    } finally {
      setPdfLoading(false)
    }
  }

  const handleEdit = () => {
    router.push(`/admin/documents/edit/${documentId}`)
  }

  const handleBack = () => {
    router.push('/admin/documents/manage')
  }

  if (loading) {
    return (
      <AdminLayout>
        <div className="flex items-center justify-center h-64">
          <div className="text-center">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto mb-4"></div>
            <p className="text-muted-foreground">Loading document...</p>
          </div>
        </div>
      </AdminLayout>
    )
  }

  if (error || !document) {
    return (
      <AdminLayout>
        <div className="flex items-center justify-center h-64">
          <div className="text-center">
            <AlertCircle className="h-12 w-12 text-destructive mx-auto mb-4" />
            <h2 className="text-lg font-semibold mb-2">Error Loading Document</h2>
            <p className="text-muted-foreground mb-4">{error || 'Document not found'}</p>
            <Button onClick={handleBack}>
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to Documents
            </Button>
          </div>
        </div>
      </AdminLayout>
    )
  }

  const securityStatus = getSecurityStatus(document.securityEndDate)

  return (
    <AdminLayout>
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-4">
          <Button onClick={handleBack}>
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back
          </Button>
          <div>
            <h1 className="text-3xl font-bold">Document Details</h1>
            <p className="text-muted-foreground">Document No: {document.documentNo}</p>
          </div>
        </div>
        <div className="flex gap-2">
          <Button onClick={handleDownloadPDF} disabled={pdfLoading}>
            <Download className="h-4 w-4 mr-2" />
            {pdfLoading ? 'Generating...' : 'Download PDF'}
          </Button>
          <Button onClick={handleEdit}>
            <Edit className="h-4 w-4 mr-2" />
            Edit
          </Button>
        </div>
      </div>

      <div className="grid gap-6">
        {/* Ship Information */}
        <Card>
          <CardHeader>
            <div className="flex items-center gap-2">
              <Ship className="h-5 w-5" />
              <CardTitle>Ship Information</CardTitle>
            </div>
          </CardHeader>
          <CardContent className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            <div className="">
              <label className="text-sm font-medium text-muted-foreground">Ship Name</label>
              <p className="text-sm mt-1 border-2 border-gray-200 rounded-lg p-2">{document.shipName || 'N/A'}</p>
            </div>
            <div>
              <label className="text-sm font-medium text-muted-foreground">Ship Owner</label>
              <p className="text-sm mt-1 border-2 border-gray-200 rounded-lg p-2">{document.shipOwner || 'N/A'}</p>
            </div>
            <div>
              <label className="text-sm font-medium text-muted-foreground">Ship IMO</label>
              <p className="text-sm mt-1 border-2 border-gray-200 rounded-lg p-2">{document.shipIMO || 'N/A'}</p>
            </div>
            <div>
              <label className="text-sm font-medium text-muted-foreground">Ship GRT</label>
              <p className="text-sm mt-1 border-2 border-gray-200 rounded-lg p-2">{document.shipGRT || 'N/A'}</p>
            </div>
            <div>
              <label className="text-sm font-medium text-muted-foreground">Gross Tonnage</label>
              <p className="text-sm mt-1 border-2 border-gray-200 rounded-lg p-2">{document.grossTonnage || 'N/A'}</p>
            </div>
            <div>
              <label className="text-sm font-medium text-muted-foreground">Call Sign</label>
              <p className="text-sm mt-1 border-2 border-gray-200 rounded-lg p-2">{document.callSign || 'N/A'}</p>
            </div>
            <div>
              <label className="text-sm font-medium text-muted-foreground">Port of Registry</label>
              <p className="text-sm mt-1 border-2 border-gray-200 rounded-lg p-2">{document.portRegistry || 'N/A'}</p>
            </div>
          </CardContent>
        </Card>

        {/* Security & Dates Information */}
        <Card>
          <CardHeader>
            <div className="flex items-center gap-2">
              <Calendar className="h-5 w-5" />
              <CardTitle>Security & Dates</CardTitle>
              <Badge className={securityStatus.variant !== 'default' ? `badge-${securityStatus.variant}` : ''}>{securityStatus.status}</Badge>
            </div>
          </CardHeader>
          <CardContent className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            <div>
              <label className="text-sm font-medium text-muted-foreground">Security Start Date</label>
              <p className="text-sm mt-1 border-2 border-gray-200 rounded-lg p-2">{formatDate(document.securityStartDate)}</p>
            </div>
            <div>
              <label className="text-sm font-medium text-muted-foreground">Security End Date</label>
              <p className="text-sm mt-1 border-2 border-gray-200 rounded-lg p-2">{formatDate(document.securityEndDate)}</p>
            </div>
            <div>
              <label className="text-sm font-medium text-muted-foreground">Date NR Entry</label>
              <p className="text-sm mt-1 border-2 border-gray-200 rounded-lg p-2">{formatDate(document.dateNREntry)}</p>
            </div>
          </CardContent>
        </Card>

        {/* Insurer Information */}
        <Card>
          <CardHeader>
            <CardTitle>Insurer Information</CardTitle>
          </CardHeader>
          <CardContent>
            <div>
              <label className="text-sm font-medium text-muted-foreground">Insurer Address</label>
              <p className="text-sm mt-1 border-2 border-gray-200 rounded-lg p-2 whitespace-pre-wrap">{document.insurerAddress || 'N/A'}</p>
            </div>
          </CardContent>
        </Card>

        {/* Additional Documents */}
        {document.additionalDocs && document.additionalDocs.length > 0 && (
          <Card>
            <CardHeader>
              <div className="flex items-center gap-2">
                <FileText className="h-5 w-5" />
                <CardTitle>Additional Documents</CardTitle>
              </div>
            </CardHeader>
            <CardContent className="grid md:grid-cols-2 gap-4">
              <div className="space-y-3">
                {document.additionalDocs.map((addDoc, index) => (
                  (addDoc.docNo || addDoc.docName) && (
                    <div key={index} className="flex items-center gap-4 p-3 bg-muted/50 rounded-lg">
                      <FileInput className="h-4 w-4 text-muted-foreground" /><label className="text-sm font-medium text-muted-foreground">Doc No:</label>
                      <div className="flex-1">
                        <p className="text-sm font-medium mt-1 border-2 border-gray-200 rounded-lg p-2">{addDoc.docNo || 'N/A'}</p>
                      </div>
                    </div>
                  )
                ))}
              </div>
              <div className="space-y-3">
                {document.additionalDocs.map((addDoc, index) => (
                  (addDoc.docNo || addDoc.docName) && (
                    <div key={index} className="flex items-center gap-4 p-3 bg-muted/50 rounded-lg">
                      <FileText className="h-4 w-4 text-muted-foreground" /><label className="text-sm font-medium text-muted-foreground">Doc Name:</label>
                      <div className="flex-1">
                        <p className="text-sm font-medium mt-1 border-2 border-gray-200 rounded-lg p-2">{addDoc.docName || 'Unnamed Document'}</p>
                      </div>
                    </div>
                  )
                ))}
              </div>
            </CardContent>
          </Card>
        )}

        {/* Metadata */}
        <Card>
          <CardHeader>
            <CardTitle>Document Metadata</CardTitle>
          </CardHeader>
          <CardContent className="grid md:grid-cols-2 gap-4">
            <div>
              <label className="text-sm font-medium text-muted-foreground">Created At</label>
              <p className="text-sm mt-1 border-2 border-gray-200 rounded-lg p-2">{document.createdAt ? formatDate(document.createdAt) : 'N/A'}</p>
            </div>
            <div>
              <label className="text-sm font-medium text-muted-foreground">Last Updated</label>
              <p className="text-sm mt-1 border-2 border-gray-200 rounded-lg p-2">{document.updatedAt ? formatDate(document.updatedAt) : 'N/A'}</p>
            </div>
          </CardContent>
        </Card>
      </div>
    </AdminLayout>
  )
}