"use client"

import { useState } from "react"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Search, Download, FileText, Ship, Calendar, User } from "lucide-react"

// Mock data for demonstration
const mockCertificateDetails = {
  id: "35125002AFS",
  shipName: "ALBA",
  owner: "CRYSTAL GAS INC.",
  imo: "9,268,112",
  grt: "NA",
  grossTonnage: "57064",
  callSign: "P5A17",
  portRegistry: "ST. MAARTEN",
  securityStartDate: "12/01/2023",
  securityEndDate: "16/05/2025",
  insurerAddress: "F25 CF 48, SAIF SUITE AL DHAID RD, SAIF ZONE, SHARJAH, UNITED ARAB EMIRATES",
  dateOfNREntry: "10/05/2023",
  additionalDocuments: [
    { docNo: "35125002BWMC", docName: "INTERNATIONAL BALLAST WATER MANAGEMENT CERTIFICATE" },
    { docNo: "35125002CC", docName: "CERTIFICATE OF CLASSIFICATION" },
    { docNo: "35125002DOC", docName: "DOCUMENT OF COMPLIANCE" },
    { docNo: "35125002IOPP", docName: "INTERNATIONAL OIL POLLUTION PREVENTION CERTIFICATE - IOPP" },
    { docNo: "35125002ISSC", docName: "INTERNATIONAL SHIP SECURITY CERTIFICATE" },
    { docNo: "35125002TC", docName: "INTERNATIONAL TONNAGE CERTIFICATE (1969)" },
    { docNo: "35125002MLC", docName: "MARITIME LABOUR CERTIFICATE" },
    { docNo: "35125002SMC", docName: "SAFETY MANAGEMENT CERTIFICATE" },
  ],
}

export default function VerifyPage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [certificateDetails, setCertificateDetails] = useState<typeof mockCertificateDetails | null>(null)
  const [isSearching, setIsSearching] = useState(false)

  const handleSearch = () => {
    setIsSearching(true)
    // Simulate API call
    setTimeout(() => {
      if (searchQuery.toLowerCase().includes("35125002")) {
        setCertificateDetails(mockCertificateDetails)
      } else {
        setCertificateDetails(null)
      }
      setIsSearching(false)
    }, 1000)
  }

  return (
    <main className="min-h-screen flex flex-col">
      <Navbar />

      <section className="bg-primary py-12">
        <div className="container">
          <div className="max-w-3xl mx-auto text-center text-white">
            <h1 className="text-3xl md:text-4xl font-bold mb-4">Verify Ship Certificate</h1>
            <p className="text-white/80 mb-8">
              Enter the certificate number to verify and view the details of your ship documentation.
            </p>

            <div className="flex gap-2 max-w-md mx-auto">
              <div className="relative flex-1">
                <Input
                  placeholder="Enter certificate number..."
                  className="pr-10 bg-white/10 text-white border-white/20 focus-visible:ring-secondary"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
                <Search className="absolute right-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-white/50" />
              </div>
              <Button
                className="bg-secondary text-primary hover:bg-secondary/90"
                onClick={handleSearch}
                disabled={isSearching}
              >
                {isSearching ? "Searching..." : "Verify"}
              </Button>
            </div>

            <p className="text-white/60 text-sm mt-4">Example: 35125002AFS, 1402724AFS, 2501242000AFS</p>
          </div>
        </div>
      </section>

      <section className="py-12 flex-1">
        <div className="container">
          {certificateDetails ? (
            <div className="max-w-4xl mx-auto">
              <Card>
                <CardHeader className="border-b">
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div>
                      <CardTitle className="text-2xl">Certificate Details</CardTitle>
                      <p className="text-muted-foreground">Document No: {certificateDetails.id}</p>
                    </div>
                    <Button className="w-full md:w-auto">
                      <Download className="mr-2 h-4 w-4" />
                      Download PDF
                    </Button>
                  </div>
                </CardHeader>
                <CardContent className="p-6">
                  <Tabs defaultValue="details">
                    <TabsList className="mb-6">
                      <TabsTrigger value="details">Ship Details</TabsTrigger>
                      <TabsTrigger value="documents">Additional Documents</TabsTrigger>
                    </TabsList>

                    <TabsContent value="details">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="space-y-4">
                          <div>
                            <h3 className="flex items-center text-lg font-medium mb-2">
                              <Ship className="mr-2 h-5 w-5 text-primary" />
                              Ship Information
                            </h3>
                            <div className="grid grid-cols-1 gap-3">
                              <div className="flex justify-between py-2 border-b">
                                <span className="text-muted-foreground">Ship Name</span>
                                <span className="font-medium">{certificateDetails.shipName}</span>
                              </div>
                              <div className="flex justify-between py-2 border-b">
                                <span className="text-muted-foreground">Ship Owner</span>
                                <span className="font-medium">{certificateDetails.owner}</span>
                              </div>
                              <div className="flex justify-between py-2 border-b">
                                <span className="text-muted-foreground">IMO Number</span>
                                <span className="font-medium">{certificateDetails.imo}</span>
                              </div>
                              <div className="flex justify-between py-2 border-b">
                                <span className="text-muted-foreground">GRT</span>
                                <span className="font-medium">{certificateDetails.grt}</span>
                              </div>
                              <div className="flex justify-between py-2 border-b">
                                <span className="text-muted-foreground">Gross Tonnage</span>
                                <span className="font-medium">{certificateDetails.grossTonnage}</span>
                              </div>
                              <div className="flex justify-between py-2 border-b">
                                <span className="text-muted-foreground">Call Sign</span>
                                <span className="font-medium">{certificateDetails.callSign}</span>
                              </div>
                              <div className="flex justify-between py-2 border-b">
                                <span className="text-muted-foreground">Port of Registry</span>
                                <span className="font-medium">{certificateDetails.portRegistry}</span>
                              </div>
                            </div>
                          </div>
                        </div>

                        <div className="space-y-4">
                          <div>
                            <h3 className="flex items-center text-lg font-medium mb-2">
                              <Calendar className="mr-2 h-5 w-5 text-primary" />
                              Certificate Information
                            </h3>
                            <div className="grid grid-cols-1 gap-3">
                              <div className="flex justify-between py-2 border-b">
                                <span className="text-muted-foreground">Security Start Date</span>
                                <span className="font-medium">{certificateDetails.securityStartDate}</span>
                              </div>
                              <div className="flex justify-between py-2 border-b">
                                <span className="text-muted-foreground">Security End Date</span>
                                <span className="font-medium">{certificateDetails.securityEndDate}</span>
                              </div>
                              <div className="flex justify-between py-2 border-b">
                                <span className="text-muted-foreground">Date of NR Entry</span>
                                <span className="font-medium">{certificateDetails.dateOfNREntry}</span>
                              </div>
                            </div>
                          </div>

                          <div>
                            <h3 className="flex items-center text-lg font-medium mb-2">
                              <User className="mr-2 h-5 w-5 text-primary" />
                              Insurer Information
                            </h3>
                            <div className="grid grid-cols-1 gap-3">
                              <div className="flex justify-between py-2 border-b">
                                <span className="text-muted-foreground">Insurer Address</span>
                                <span className="font-medium">{certificateDetails.insurerAddress}</span>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </TabsContent>

                    <TabsContent value="documents">
                      <div className="space-y-4">
                        <h3 className="flex items-center text-lg font-medium mb-2">
                          <FileText className="mr-2 h-5 w-5 text-primary" />
                          Additional Documents
                        </h3>

                        <div className="border rounded-lg overflow-hidden">
                          <table className="w-full">
                            <thead className="bg-muted">
                              <tr>
                                <th className="px-4 py-3 text-left text-sm font-medium">Document No.</th>
                                <th className="px-4 py-3 text-left text-sm font-medium">Document Name</th>
                              </tr>
                            </thead>
                            <tbody className="divide-y">
                              {certificateDetails.additionalDocuments.map((doc, index) => (
                                <tr key={index} className="hover:bg-muted/50">
                                  <td className="px-4 py-3 text-sm">{doc.docNo}</td>
                                  <td className="px-4 py-3 text-sm">{doc.docName}</td>
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>
                      </div>
                    </TabsContent>
                  </Tabs>
                </CardContent>
              </Card>
            </div>
          ) : (
            <div className="max-w-md mx-auto text-center">
              {searchQuery && !isSearching ? (
                <div className="p-8 rounded-lg bg-muted">
                  <div className="w-16 h-16 rounded-full bg-muted-foreground/20 flex items-center justify-center mx-auto mb-4">
                    <Search className="h-8 w-8 text-muted-foreground" />
                  </div>
                  <h2 className="text-xl font-bold mb-2">No Results Found</h2>
                  <p className="text-muted-foreground mb-4">
                    We couldn't find any certificate matching "{searchQuery}". Please check the certificate number and
                    try again.
                  </p>
                  <Button variant="outline" onClick={() => setSearchQuery("")}>
                    Clear Search
                  </Button>
                </div>
              ) : (
                <div className="p-8 rounded-lg bg-muted">
                  <div className="w-16 h-16 rounded-full bg-muted-foreground/20 flex items-center justify-center mx-auto mb-4">
                    <FileText className="h-8 w-8 text-muted-foreground" />
                  </div>
                  <h2 className="text-xl font-bold mb-2">Enter Certificate Number</h2>
                  <p className="text-muted-foreground">
                    Please enter a valid certificate number in the search box above to view the details.
                  </p>
                </div>
              )}
            </div>
          )}
        </div>
      </section>

      <Footer />
    </main>
  )
}
