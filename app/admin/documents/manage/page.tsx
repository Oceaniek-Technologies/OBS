"use client";

import type React from "react";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { MoreHorizontal, Edit, Eye, Download, Trash2 } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Badge } from "@/components/ui/badge";
import { toast } from "@/components/ui/use-toast";
import { BASE_API_URL } from "@/components/content";
import { AdminLayout } from "@/components/admin/layout";

interface AdditionalDocument {
  docNo: string;
  docName: string;
}

interface Document {
  id: string;
  documentNo: string;
  shipName: string;
  shipOwner: string;
  shipIMO: string;
  callSign: string;
  shipGRT: string;
  grossTonnage: string;
  portRegistry: string;
  dateNREntry: string;
  securityStartDate: string;
  securityEndDate: string;
  insurerAddress: string;
  additionalDocs: AdditionalDocument[];
}

const formatDate = (dateString: string | undefined): string => {
  if (!dateString) return "N/A";
  try {
    const date = new Date(dateString);
    return date.toLocaleDateString();
  } catch (error) {
    console.error("Error formatting date:", error);
    return "Invalid Date";
  }
};

const getStatusBadge = (statusText: string): React.ReactElement => {
  let badgeColor = "bg-gray-400"; // Default color

  if (statusText.startsWith("EXPIRED")) {
    badgeColor = "bg-red-500";
  } else if (statusText.startsWith("EXPIRING SOON")) {
    badgeColor = "bg-yellow-500 text-black";
  } else if (statusText.startsWith("ACTIVE")) {
    badgeColor = "bg-green-500";
  }

  return <Badge className={badgeColor}>{statusText}</Badge>;
};

const generateDocumentContent = (doc: Document): string => {
  let content = `Document No: ${doc.documentNo || "N/A"}\n`;
  content += `Ship Name: ${doc.shipName || "N/A"}\n`;
  content += `Ship Owner: ${doc.shipOwner || "N/A"}\n`;
  content += `IMO Number: ${doc.shipIMO || "N/A"}\n`;
  content += `Call Sign: ${doc.callSign || "N/A"}\n`;
  content += `GRT: ${doc.shipGRT || "N/A"}\n`;
  content += `Gross Tonnage: ${doc.grossTonnage || "N/A"}\n`;
  content += `Port of Registry: ${doc.portRegistry || "N/A"}\n`;
  content += `Date NR Entry: ${formatDate(doc.dateNREntry)}\n`;
  content += `Security Start Date: ${formatDate(doc.securityStartDate)}\n`;
  content += `Security End Date: ${formatDate(doc.securityEndDate)}\n`;
  content += `Insurer Address: ${doc.insurerAddress || "N/A"}\n`;

  if (doc.additionalDocs && doc.additionalDocs.length > 0) {
    content += "\nAdditional Documents:\n";
    doc.additionalDocs.forEach((addDoc, index) => {
      content += `${index + 1}. ${addDoc.docNo || "N/A"} - ${
        addDoc.docName || "N/A"
      }\n`;
    });
  }

  return content;
};

const AdminDocumentsManagePage = () => {
  const [documents, setDocuments] = useState<Document[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  useEffect(() => {
    fetchDocuments();
  }, []);

  const fetchDocuments = async () => {
    setLoading(true);
    try {
      const response = await fetch(`${BASE_API_URL}/add-documents`, {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
        },
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();

      // Handle both array response and paginated response
      if (Array.isArray(data)) {
        setDocuments(data);
      } else if (data.docs && Array.isArray(data.docs)) {
        setDocuments(data.docs);
      } else {
        setDocuments([]);
      }
    } catch (error) {
      console.error("Could not fetch documents:", error);
      toast({
        title: "Error!",
        description: `Failed to fetch documents: ${
          error instanceof Error ? error.message : "Unknown error"
        }`,
        variant: "destructive",
      });
      setDocuments([]);
    } finally {
      setLoading(false);
    }
  };

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchQuery(e.target.value);
  };

  const filteredDocuments = documents.filter(
    (doc) =>
      doc.documentNo?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      doc.shipName?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      doc.shipOwner?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      doc.shipIMO?.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleView = (id: string) => {
    router.push(`/admin/documents/view/${id}`);
  };

  const handleEdit = (id: string) => {
    router.push(`/admin/documents/edit/${id}`);
  };

  const handleDelete = async (id: string, documentNo: string) => {
    if (
      !window.confirm(`Are you sure you want to delete document ${documentNo}?`)
    ) {
      return;
    }

    setLoading(true);
    try {
      const response = await fetch(`${BASE_API_URL}/add-documents/${id}`, {
        method: "DELETE",
        headers: {
          "Content-Type": "application/json",
        },
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      toast({
        title: "Success!",
        description: `Document ${documentNo} deleted successfully.`,
      });
      fetchDocuments(); // Refresh the document list
    } catch (error) {
      console.error("Could not delete document:", error);
      toast({
        title: "Error!",
        description: `Failed to delete document: ${
          error instanceof Error ? error.message : "Unknown error"
        }`,
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  const handleDownload = async (id: string, documentNo: string) => {
    if (typeof window === "undefined" || !id) {
      toast({
        title: "Error!",
        description: "Invalid document ID",
        variant: "destructive",
      })
      return
    }
  
    try {
      setLoading(true)
      const response = await fetch(`${BASE_API_URL}/add-documents/${id}`, {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
        },
      })
  
      if (!response.ok) {
        throw new Error(`Failed to fetch document: ${response.status}`)
      }
  
      const doc = await response.json()
  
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
          doc.additionalDocs.forEach((addDoc: AdditionalDocument, index: number) => {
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
        const a = document.createElement("a")
        a.href = url
        a.download = `${(documentNo || doc.documentNo || id).replace(/[^a-zA-Z0-9]/g, "_")}_certificate.txt`
        document.body.appendChild(a)
        a.click()
        document.body.removeChild(a)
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
      setLoading(false)
    }
  }

  const getSecurityStatusText = (endDate: string | undefined): string => {
    if (!endDate) return "UNKNOWN STATUS";

    try {
      const end = new Date(endDate);
      const today = new Date();
      const diffTime = end.getTime() - today.getTime();
      const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

      if (diffDays < 0) return `EXPIRED (${Math.abs(diffDays)} days ago)`;
      if (diffDays <= 30) return `EXPIRING SOON (${diffDays} days remaining)`;
      return `ACTIVE (${diffDays} days remaining)`;
    } catch {
      return "INVALID DATE";
    }
  };

  return (
    <AdminLayout>
      <div>
        <div className="flex items-center justify-between mb-4">
          <h1 className="text-2xl font-semibold">Manage Documents</h1>
          <Input
            type="search"
            placeholder="Search documents..."
            value={searchQuery}
            onChange={handleSearchChange}
            className="w-1/3"
          />
        </div>

        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Document No</TableHead>
              <TableHead>Ship Name</TableHead>
              <TableHead>Ship Owner</TableHead>
              <TableHead>Ship IMO</TableHead>
              <TableHead>Ship GRT</TableHead>
              <TableHead>Security End Date</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {loading ? (
              <TableRow>
                <TableCell colSpan={8} className="text-center py-8">
                  <div className="flex items-center justify-center">
                    <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-gray-900 mr-2"></div>
                    Loading documents...
                  </div>
                </TableCell>
              </TableRow>
            ) : filteredDocuments.length === 0 ? (
              <TableRow>
                <TableCell
                  colSpan={8}
                  className="text-center py-8 text-gray-500"
                >
                  No documents found
                </TableCell>
              </TableRow>
            ) : (
              filteredDocuments.map((doc) => {
                const status = getSecurityStatusText(doc.securityEndDate);
                return (
                  <TableRow
                    key={doc.id}
                    className="hover:bg-gray-50 cursor-pointer"
                    onClick={() => handleView(doc.id)}
                  >
                    <TableCell className="font-medium">
                      {doc.documentNo || "N/A"}
                    </TableCell>
                    <TableCell>{doc.shipName || "N/A"}</TableCell>
                    <TableCell>{doc.shipOwner || "N/A"}</TableCell>
                    <TableCell>{doc.shipIMO || "N/A"}</TableCell>
                    <TableCell>{doc.shipGRT || "N/A"}</TableCell>
                    <TableCell>{formatDate(doc.securityEndDate)}</TableCell>
                    <TableCell>{getStatusBadge(status)}</TableCell>
                    <TableCell onClick={(e) => e.stopPropagation()}>
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button
                            variant="ghost"
                            size="icon"
                            className="h-8 w-8"
                            disabled={loading}
                          >
                            <MoreHorizontal className="h-4 w-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuItem
                            onClick={() => handleView(doc.id)}
                            disabled={!doc.id}
                          >
                            <Eye className="h-4 w-4 mr-2" />
                            View Details
                          </DropdownMenuItem>
                          <DropdownMenuItem
                            onClick={() => handleEdit(doc.id)}
                            disabled={!doc.id}
                          >
                            <Edit className="h-4 w-4 mr-2" />
                            Edit Document
                          </DropdownMenuItem>
                          <DropdownMenuItem
                            onClick={() =>
                              handleDownload(doc.id, doc.documentNo)
                            }
                            disabled={!doc.id}
                          >
                            <Download className="h-4 w-4 mr-2" />
                            Download
                          </DropdownMenuItem>
                          <DropdownMenuItem
                            className="text-destructive focus:text-destructive"
                            onClick={() => handleDelete(doc.id, doc.documentNo)}
                            disabled={!doc.id}
                          >
                            <Trash2 className="h-4 w-4 mr-2" />
                            Delete
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </TableCell>
                  </TableRow>
                );
              })
            )}
          </TableBody>
        </Table>
      </div>
    </AdminLayout>
  );
};

export default AdminDocumentsManagePage;
