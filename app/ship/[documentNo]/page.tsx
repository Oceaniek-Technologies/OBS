"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import {
  Download,
  FileText,
  Ship,
  User,
  MapPin,
  Shield,
  CheckCircle,
  AlertTriangle,
  XCircle,
  ArrowLeft,
  FileInput,
} from "lucide-react"
import jsPDF from "jspdf"
import { BASE_API_URL } from "@/components/content"

interface AdditionalDoc {
  docNo: string
  docName: string
  id?: string
}

interface ShipData {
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
  additionalDocs: AdditionalDoc[]
  createdAt: string
  updatedAt: string
}

function getDocumentStatus(endDate: string) {
  if (!endDate) return { status: "Unknown", color: "secondary", icon: AlertTriangle }
  
  const today = new Date()
  const expiryDate = new Date(endDate)
  const daysUntilExpiry = Math.ceil((expiryDate.getTime() - today.getTime()) / (1000 * 60 * 60 * 24))

  if (daysUntilExpiry < 0) {
    return { status: "Expired", color: "destructive", icon: XCircle }
  } else if (daysUntilExpiry <= 30) {
    return { status: "Expiring Soon", color: "secondary", icon: AlertTriangle }
  } else {
    return { status: "Active", color: "default", icon: CheckCircle }
  }
}

function formatDate(dateString: string) {
  if (!dateString) return 'N/A'
  try {
    return new Date(dateString).toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    })
  } catch {
    return dateString
  }
}

export default function ShipDetailsPage({
  params,
}: {
  params: { documentNo: string }
}) {
  const router = useRouter()
  const [shipData, setShipData] = useState<ShipData | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    fetchShipData()
  }, [params.documentNo])

  const fetchShipData = async () => {
    try {
      setIsLoading(true)
      setError(null)
      
      // First try to search for the document
      const searchResponse = await fetch(`/api/documents/search?q=${encodeURIComponent(params.documentNo)}`)
      const searchData = await searchResponse.json()

      if (searchData.success && searchData.documents && searchData.documents.length > 0) {
        // Find exact match by document number
        const exactMatch = searchData.documents.find(
          (doc: any) => doc.documentNo.toLowerCase() === params.documentNo.toLowerCase(),
        )

        if (exactMatch) {
          // If we found a match but some fields are missing, try to fetch full details by ID
          if (!exactMatch.shipGRT || !exactMatch.grossTonnage || !exactMatch.callSign || !exactMatch.portRegistry) {
            try {
              const detailResponse = await fetch(`${BASE_API_URL}/add-documents/${exactMatch.id}`)
              if (detailResponse.ok) {
                const detailData = await detailResponse.json()
                // Merge the detailed data with search result
                setShipData({
                  ...exactMatch,
                  ...detailData,
                  // Ensure all fields are properly mapped
                  shipGRT: detailData.shipGRT || exactMatch.shipGRT || 'N/A',
                  grossTonnage: detailData.grossTonnage || exactMatch.grossTonnage || 'N/A',
                  callSign: detailData.callSign || exactMatch.callSign || 'N/A',
                  portRegistry: detailData.portRegistry || exactMatch.portRegistry || 'N/A',
                  insurerAddress: detailData.insurerAddress || exactMatch.insurerAddress || 'N/A',
                  additionalDocs: detailData.additionalDocs || exactMatch.additionalDocs || []
                })
              } else {
                setShipData(exactMatch)
              }
            } catch (detailError) {
              console.warn("Could not fetch detailed data, using search result:", detailError)
              setShipData(exactMatch)
            }
          } else {
            setShipData(exactMatch)
          }
        } else {
          setError("Document not found")
        }
      } else {
        // If search fails, try direct API call assuming documentNo might be an ID
        try {
          const directResponse = await fetch(`${BASE_API_URL}/add-documents/${params.documentNo}`)
          if (directResponse.ok) {
            const directData = await directResponse.json()
            setShipData(directData)
          } else {
            setError("Document not found")
          }
        } catch (directError) {
          console.error("Direct fetch also failed:", directError)
          setError("Document not found")
        }
      }
    } catch (error) {
      console.error("Error fetching ship data:", error)
      setError("Failed to load document data")
    } finally {
      setIsLoading(false)
    }
  }

  const generateDocumentContent = (doc: ShipData) => {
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
    if (!shipData) return

    try {
      // Use the same PDF generation logic as the view document page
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
      doc_pdf.text(`Document No. ${shipData.documentNo || "N/A"}`, 10, 50)

      // Main content area
      let yPos = 70
      const leftMargin = 10
      const rightMargin = pageWidth - 10
      const contentWidth = rightMargin - leftMargin

      // Ship Information Table
      doc_pdf.setFillColor(lightGray[0], lightGray[1], lightGray[2])
      doc_pdf.rect(leftMargin, yPos - 4, contentWidth, 14, 'F')
      
      doc_pdf.setFontSize(10)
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
        doc_pdf.text(header, leftMargin + (index * colWidth) + 2, yPos + 2, { maxWidth: colWidth - 4 })
      })
      
      yPos += 14
      
      // Table data
      doc_pdf.setFont("helvetica", "normal")
      const tableData = [
        shipData.shipName || "N/A",
        shipData.grossTonnage || "N/A",
        shipData.shipIMO || "N/A", 
        shipData.callSign || "N/A",
        shipData.portRegistry || "N/A",
        shipData.shipGRT || "N/A"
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
      doc_pdf.setFontSize(10)
      doc_pdf.setFont("helvetica", "bold")
      doc_pdf.text("Ship Owner Name:", leftMargin, yPos)
      doc_pdf.setFont("helvetica", "normal") 
      doc_pdf.text(shipData.shipOwner || "N/A", leftMargin + 50, yPos)
      yPos += 10

      // Insurer Address
      doc_pdf.setFont("helvetica", "bold")
      doc_pdf.text("Insurer Address:", leftMargin, yPos)
      doc_pdf.setFont("helvetica", "normal")
      if (shipData.insurerAddress) {
        const splitAddress = doc_pdf.splitTextToSize(shipData.insurerAddress, contentWidth - 50)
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
      doc_pdf.text(formatDate(shipData.securityStartDate), leftMargin + 50, yPos)
      yPos += 8

      doc_pdf.setFont("helvetica", "bold")
      doc_pdf.text("Security End Date:", leftMargin, yPos)
      doc_pdf.setFont("helvetica", "normal")
      doc_pdf.text(formatDate(shipData.securityEndDate), leftMargin + 50, yPos)
      yPos += 8

      doc_pdf.setFont("helvetica", "bold")
      doc_pdf.text("Date of NR Entry:", leftMargin, yPos)
      doc_pdf.setFont("helvetica", "normal")
      doc_pdf.text(formatDate(shipData.dateNREntry), leftMargin + 50, yPos)
      yPos += 15

      // Additional Documents Section
      if (shipData.additionalDocs && shipData.additionalDocs.length > 0) {
        doc_pdf.setFont("helvetica", "bold")
        doc_pdf.setFontSize(12)
        doc_pdf.text("Additional Documents Issued For This Ship:", leftMargin, yPos)
        yPos += 10

        // Table headers for additional docs
        doc_pdf.setFillColor(lightGray[0], lightGray[1], lightGray[2])
        doc_pdf.rect(leftMargin, yPos - 3, contentWidth, 8, 'F')
        doc_pdf.setFontSize(10)
        doc_pdf.text("Document No.", leftMargin + 5, yPos + 2)
        doc_pdf.text("Document Name", leftMargin + 80, yPos + 2)
        yPos += 8

        // Draw border
        doc_pdf.setDrawColor(darkGray[0], darkGray[1], darkGray[2])
        doc_pdf.rect(leftMargin, yPos - 11, contentWidth, 8)
        doc_pdf.line(leftMargin + 75, yPos - 11, leftMargin + 75, yPos - 3)

        doc_pdf.setFont("helvetica", "normal")
        shipData.additionalDocs.forEach((addDoc: AdditionalDoc, index: number) => {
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
      doc_pdf.setFontSize(8)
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
      doc_pdf.save(`${shipData.documentNo || shipData.id}_certificate.pdf`)

    } catch (error) {
      console.error("Error generating PDF:", error)
      // Fallback to text download
      const textContent = generateDocumentContent(shipData)
      const blob = new Blob([textContent], { type: "text/plain" })
      const url = URL.createObjectURL(blob)
      const a = document.createElement("a")
      a.href = url
      a.download = `ship-certificate-${shipData.documentNo}.txt`
      document.body.appendChild(a)
      a.click()
      document.body.removeChild(a)
      URL.revokeObjectURL(url)
    }
  }

  if (isLoading) {
    return (
      <main className="min-h-screen flex flex-col">
        <Navbar />
        <div className="flex-1 flex items-center justify-center p-4">
          <div className="text-center">
            <Ship className="h-12 w-12 mx-auto mb-4 animate-pulse text-primary" />
            <p className="text-lg font-medium">Loading ship details...</p>
          </div>
        </div>
        <Footer />
      </main>
    )
  }

  if (error || !shipData) {
    return (
      <main className="min-h-screen flex flex-col">
        <Navbar />
        <div className="flex-1 flex items-center justify-center p-4">
          <div className="text-center max-w-md">
            <XCircle className="h-12 w-12 mx-auto mb-4 text-red-500" />
            <h1 className="text-xl sm:text-2xl font-bold mb-2">Document Not Found</h1>
            <p className="text-muted-foreground mb-4 text-sm sm:text-base">
              {error || "The requested ship certificate could not be found."}
            </p>
            <Button onClick={() => router.push("/")} className="gap-2">
              <ArrowLeft className="h-4 w-4" />
              Back to Search
            </Button>
          </div>
        </div>
        <Footer />
      </main>
    )
  }

  const documentStatus = getDocumentStatus(shipData.securityEndDate)
  const StatusIcon = documentStatus.icon

  return (
    <main className="min-h-screen flex flex-col">
      <Navbar />

      {/* Header Section */}
      <section className="bg-primary pt-44 sm:pt-52 py-8 sm:py-16">
        <div className="container px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center text-white">
              <div className="flex items-center justify-center gap-2 mb-4">
                <Ship className="h-6 w-6 sm:h-8 sm:w-8" />
                <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold">Ship Certificate Details</h1>
              </div>
              <p className="text-white/80 mb-4 text-sm sm:text-base px-4">
                Complete verification details for document: 
                <span className="block sm:inline font-semibold mt-1 sm:mt-0 sm:ml-1">
                  {shipData.documentNo}
                </span>
              </p>
              <div className="flex items-center justify-center gap-2">
                <StatusIcon className="h-4 w-4 sm:h-5 sm:w-5" />
                <Badge variant={documentStatus.color as any} className="text-xs sm:text-sm px-2 sm:px-3 py-1">
                  {documentStatus.status}
                </Badge>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-6 sm:py-12 flex-1">
        <div className="container px-4">
          <div className="max-w-6xl mx-auto">
            <Button
              variant="ghost"
              onClick={() => router.push("/")}
              className="text-primary hover:bg-white/10 mb-4 gap-2 text-sm sm:text-base"
            >
              <ArrowLeft className="h-4 w-4" />
              Back to Search
            </Button>
            
            <Card className="shadow-lg">
              <CardHeader className="border-b p-4 sm:p-6">
                <div className="flex sm:flex-row justify-between flex-col gap-4">
                  <div className="space-y-2">
                    <CardTitle className="text-xl sm:text-2xl flex items-start gap-2">
                      <FileText className="h-5 w-5 sm:h-6 sm:w-6 text-primary mt-1 flex-shrink-0" />
                      <span className="break-words">{shipData.shipName || 'N/A'}</span>
                    </CardTitle>
                    <div className="text-muted-foreground text-sm sm:text-base space-y-1">
                      <p>Document No: <span className="font-medium">{shipData.documentNo || 'N/A'}</span></p>
                      <p>IMO: <span className="font-medium">{shipData.shipIMO || 'N/A'}</span></p>
                    </div>
                  </div>
                  <Button onClick={handleDownloadPDF} className=" gap-2 text-sm sm:text-base">
                    <Download className="h-4 w-4" />
                    Download Certificate
                  </Button>
                </div>
              </CardHeader>

              <CardContent className="p-4 sm:p-6">
                <Tabs defaultValue="overview" className="w-full">
                  <TabsList className="grid w-full grid-cols-2 sm:grid-cols-4 h-auto p-1 bg-muted/50">
                    <TabsTrigger
                      value="overview"
                      className="text-xs sm:text-sm py-2 px-2 sm:px-4 data-[state=active]:bg-white data-[state=active]:text-primary"
                    >
                      Overview
                    </TabsTrigger>
                    <TabsTrigger
                      value="technical"
                      className="text-xs sm:text-sm py-2 px-2 sm:px-4 data-[state=active]:bg-white data-[state=active]:text-primary"
                    >
                      Technical
                    </TabsTrigger>
                    <TabsTrigger
                      value="security"
                      className="text-xs sm:text-sm py-2 px-2 sm:px-4 data-[state=active]:bg-white data-[state=active]:text-primary"
                    >
                      Security
                    </TabsTrigger>
                    <TabsTrigger
                      value="documents"
                      className="text-xs sm:text-sm py-2 px-2 sm:px-4 data-[state=active]:bg-white data-[state=active]:text-primary"
                    >
                      Documents
                    </TabsTrigger>
                  </TabsList>

                  <TabsContent value="overview" className="mt-6">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                      {/* Ship Information */}
                      <Card className="shadow-sm">
                        <CardHeader className="pb-3">
                          <CardTitle className="flex items-center gap-2 text-lg">
                            <Ship className="h-5 w-5 text-primary" />
                            Ship Information
                          </CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-3">
                          <div className="space-y-3">
                            <div className="flex flex-col sm:flex-row sm:justify-between py-2 border-b">
                              <span className="text-muted-foreground text-sm sm:text-base font-medium">Ship Name</span>
                              <span className="font-medium text-sm sm:text-base break-words">{shipData.shipName || 'N/A'}</span>
                            </div>
                            <div className="flex flex-col sm:flex-row sm:justify-between py-2 border-b">
                              <span className="text-muted-foreground text-sm sm:text-base font-medium">Ship Owner</span>
                              <span className="font-medium text-sm sm:text-base break-words">{shipData.shipOwner || 'N/A'}</span>
                            </div>
                            <div className="flex flex-col sm:flex-row sm:justify-between py-2 border-b">
                              <span className="text-muted-foreground text-sm sm:text-base font-medium">IMO Number</span>
                              <span className="font-medium text-sm sm:text-base">{shipData.shipIMO || 'N/A'}</span>
                            </div>
                            <div className="flex flex-col sm:flex-row sm:justify-between py-2 border-b">
                              <span className="text-muted-foreground text-sm sm:text-base font-medium">Call Sign</span>
                              <span className="font-medium text-sm sm:text-base">{shipData.callSign || 'N/A'}</span>
                            </div>
                          </div>
                        </CardContent>
                      </Card>

                      {/* Registry Information */}
                      <Card className="shadow-sm">
                        <CardHeader className="pb-3">
                          <CardTitle className="flex items-center gap-2 text-lg">
                            <MapPin className="h-5 w-5 text-primary" />
                            Registry Information
                          </CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-3">
                          <div className="space-y-3">
                            <div className="flex flex-col sm:flex-row sm:justify-between py-2 border-b">
                              <span className="text-muted-foreground text-sm sm:text-base font-medium">Port of Registry</span>
                              <span className="font-medium text-sm sm:text-base break-words">{shipData.portRegistry || 'N/A'}</span>
                            </div>
                            <div className="flex flex-col sm:flex-row sm:justify-between py-2 border-b">
                              <span className="text-muted-foreground text-sm sm:text-base font-medium">Date of NR Entry</span>
                              <span className="font-medium text-sm sm:text-base">{formatDate(shipData.dateNREntry)}</span>
                            </div>
                            <div className="flex flex-col sm:flex-row sm:justify-between py-2 border-b">
                              <span className="text-muted-foreground text-sm sm:text-base font-medium">Last Updated</span>
                              <span className="font-medium text-sm sm:text-base">{formatDate(shipData.updatedAt)}</span>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    </div>
                  </TabsContent>

                  <TabsContent value="technical" className="mt-6">
                    <Card className="shadow-sm">
                      <CardHeader className="pb-3">
                        <CardTitle className="flex items-center gap-2">
                          <Ship className="h-5 w-5 text-primary" />
                          Technical Specifications
                        </CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                          <div className="text-center p-4 bg-muted/80 rounded-lg">
                            <label className="text-sm font-medium text-muted-foreground block mb-2">GRT</label>
                            <div className="text-xl sm:text-2xl font-bold text-primary">{shipData.shipGRT || 'N/A'}</div>
                          </div>
                          <div className="text-center p-4 bg-muted/30 rounded-lg">
                            <label className="text-sm font-medium text-muted-foreground block mb-2">Gross Tonnage</label>
                            <div className="text-2xl font-bold">{shipData.grossTonnage || 'N/A'}</div>
                          </div>
                          <div className="text-center p-4 bg-muted/30 rounded-lg">
                            <label className="text-sm font-medium text-muted-foreground block mb-2">IMO Number</label>
                            <div className="text-2xl font-bold">{shipData.shipIMO || 'N/A'}</div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </TabsContent>

                  <TabsContent value="security" className="mt-6">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                      <Card>
                        <CardHeader>
                          <CardTitle className="flex items-center gap-2">
                            <Shield className="h-5 w-5 text-primary" />
                            Security Certificate
                          </CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                          <div className="flex justify-between py-2 border-b">
                            <span className="text-muted-foreground">Start Date</span>
                            <span className="font-medium">{formatDate(shipData.securityStartDate)}</span>
                          </div>
                          <div className="flex justify-between py-2 border-b">
                            <span className="text-muted-foreground">End Date</span>
                            <span className="font-medium">{formatDate(shipData.securityEndDate)}</span>
                          </div>
                          <div className="flex justify-between py-2 border-b">
                            <span className="text-muted-foreground">Status</span>
                            <Badge variant={documentStatus.color as any}>{documentStatus.status}</Badge>
                          </div>
                        </CardContent>
                      </Card>

                      <Card>
                        <CardHeader>
                          <CardTitle className="flex items-center gap-2">
                            <User className="h-5 w-5 text-primary" />
                            Insurer Information
                          </CardTitle>
                        </CardHeader>
                        <CardContent>
                          <div className="space-y-2 ">
                            <label className="text-sm font-medium text-muted-foreground">Address</label>
                            <p className="text-sm leading-relaxed border p-2 rounded-lg whitespace-pre-wrap">{shipData.insurerAddress || 'N/A'}</p>
                          </div>
                        </CardContent>
                      </Card>
                    </div>
                  </TabsContent>

                  <TabsContent value="documents" className="mt-6">
                    <Card>
                      <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                          <FileText className="h-5 w-5 text-primary" />
                          Additional Documents
                        </CardTitle>
                      </CardHeader>
                      <CardContent>
                        {shipData.additionalDocs && shipData.additionalDocs.length > 0 ? (
                          <div className="space-y-3 rounded-lg">
                            <table className="min-w-full border">
                              <thead>
                                <tr>
                                  <th className="px-4 py-2 border-r  text-left">Document No</th>
                                  <th className="px-4 py-2 text-left">Document Name</th>
                                </tr>
                              </thead>
                              <tbody>
                                {shipData.additionalDocs.map((doc, index) => (
                                  <tr key={index} className="hover:bg-muted/50">
                                    <td className="px-4 py-3 border-r border-y text-sm font-mono">{doc.docNo}</td>
                                    <td className="px-4 py-3 border-y text-sm">{doc.docName}</td>
                                  </tr>
                                ))}
                              </tbody>
                            </table>
                          </div>
                        ) : (
                          <div className="text-center py-8 text-muted-foreground">
                            <FileText className="h-12 w-12 mx-auto mb-4 opacity-50" />
                            <p>No additional documents available</p>
                          </div>
                        )}
                      </CardContent>
                    </Card>
                  </TabsContent>
                </Tabs>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
