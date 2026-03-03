// PDF generation utilities for ship documents

export interface ShipData {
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
  additionalDocs?: {
    docNo: string
    docName: string
  }[]
}

interface AdditionalDoc {
  docNo: string
  docName: string
}

const formatDate = (dateString: string) => {
  const date = new Date(dateString)
  return date.toLocaleDateString()
}

export const generateDocumentContent = (doc: ShipData) => {
  return `
OCEANIEK BUREAU OF SHIPPING
Document No: ${doc.documentNo || "N/A"}

SHIP INFORMATION
================
Ship Name: ${doc.shipName || "N/A"}
Ship Owner: ${doc.shipOwner || "N/A"}
Ship IMO: ${doc.shipIMO || "N/A"}
Ship GRT: ${doc.shipGRT || "N/A"}
Gross Tonnage: ${doc.grossTonnage || "N/A"}
Call Sign: ${doc.callSign || "N/A"}
Port of Registry: ${doc.portRegistry || "N/A"}

SECURITY & DATES
================
Security Start Date: ${formatDate(doc.securityStartDate)}
Security End Date: ${formatDate(doc.securityEndDate)}
Date NR Entry: ${formatDate(doc.dateNREntry)}

INSURER INFORMATION
==================
Insurer Address: ${doc.insurerAddress || "N/A"}

${
  doc.additionalDocs && doc.additionalDocs.length > 0
    ? `
ADDITIONAL DOCUMENTS
===================
${doc.additionalDocs
  .map((addDoc, index) => (addDoc.docNo || addDoc.docName ? `${index + 1}. ${addDoc.docNo} - ${addDoc.docName}` : ""))
  .filter(Boolean)
  .join("\n")}
`
    : ""
}

Generated on: ${new Date().toLocaleDateString()}
Contact: info@oceaniekbureau.org
  `.trim()
}

export const handleDownloadPDF = async (shipData: ShipData) => {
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
      doc_pdf.addImage(logoUrl, "PNG", 0, 0, pageWidth, 40)
    } catch (error) {
      console.log("Header image not found, using colored background")
      // Fallback to colored background if image fails to load
      doc_pdf.setFillColor(primaryNavy[0], primaryNavy[1], primaryNavy[2])
      doc_pdf.rect(0, 0, pageWidth, 60, "F")

      // Yellow accent stripe
      doc_pdf.setFillColor(goldYellow[0], goldYellow[1], goldYellow[2])
      doc_pdf.rect(0, 55, pageWidth, 8, "F")

      // Company name as fallback
      doc_pdf.setFontSize(24)
      doc_pdf.setFont("helvetica", "bold")
      doc_pdf.setTextColor(255, 255, 255)
      doc_pdf.text("OCEANIEK BUREAU OF SHIPPING", pageWidth / 2, 30, { align: "center" })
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
    doc_pdf.rect(leftMargin, yPos - 4, contentWidth, 14, "F")

    doc_pdf.setFontSize(10)
    doc_pdf.setFont("helvetica", "bold")
    doc_pdf.setTextColor(0, 0, 0)

    // Table headers
    const tableHeaders = ["NAME OF SHIP", "GROSS TONNAGE", "IMO NUMBER", "CALL SIGN", "PORT OF REGISTRY", "SHIP GRT"]

    const colWidth = contentWidth / 6
    tableHeaders.forEach((header, index) => {
      doc_pdf.text(header, leftMargin + index * colWidth + 2, yPos + 2, { maxWidth: colWidth - 4 })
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
      shipData.shipGRT || "N/A",
    ]

    // Add border around table
    doc_pdf.setDrawColor(darkGray[0], darkGray[1], darkGray[2])
    doc_pdf.setLineWidth(0.5)
    doc_pdf.rect(leftMargin, yPos - 17, contentWidth, 25)

    // Vertical lines for table
    for (let i = 1; i < 6; i++) {
      doc_pdf.line(leftMargin + i * colWidth, yPos - 17, leftMargin + i * colWidth, yPos + 8)
    }

    // Horizontal line separating header and data
    doc_pdf.line(leftMargin, yPos - 5, rightMargin, yPos - 5)

    tableData.forEach((data, index) => {
      doc_pdf.text(data, leftMargin + index * colWidth + 2, yPos + 2, { maxWidth: colWidth - 4 })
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
      doc_pdf.rect(leftMargin, yPos - 3, contentWidth, 8, "F")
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
            doc_pdf.rect(leftMargin, yPos - 3, contentWidth, 8, "F")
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
    doc_pdf.rect(0, footerY, pageWidth, 25, "F")

    // Yellow stripe in footer
    doc_pdf.setFillColor(goldYellow[0], goldYellow[1], goldYellow[2])
    doc_pdf.rect(0, footerY, pageWidth, 3, "F")

    // Footer text
    doc_pdf.setFontSize(8)
    doc_pdf.setTextColor(255, 255, 255)
    doc_pdf.text(`Generated on ${new Date().toLocaleDateString()}`, leftMargin, footerY + 10)
    doc_pdf.text("OCEANIEK BUREAU OF SHIPPING", pageWidth - 20, footerY + 10, { align: "right" })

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
