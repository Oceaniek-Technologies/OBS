"use client"

import { useState, type FormEvent } from "react"
import { Search, Ship } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { useRouter } from "next/navigation"
import { searchDocuments, type Seafarer } from "@/services/payload-api"

interface ShipDocument {
  id: string
  documentNo: string
  shipName: string
  shipOwner: string
  shipIMO: string
  securityEndDate: string
  createdAt: string
}

export function HeroSection() {
  const router = useRouter()
  const [searchQuery, setSearchQuery] = useState("")
  const [searchResults, setSearchResults] = useState<ShipDocument[]>([])
  const [isLoading, setIsLoading] = useState(false)
  const [showResults, setShowResults] = useState(false)
  const [imoNumber, setImoNumber] = useState("")

  const handleSearch = async (query: string) => {
    setSearchQuery(query)

    if (query.length > 2) {
      setIsLoading(true)
      setShowResults(true)

      try {
        // Use the PayloadCMS search function
        const documents = await searchDocuments(query)

        // Convert Seafarer[] to ShipDocument[] format and limit to 5 results
        const formattedResults: ShipDocument[] = documents.slice(0, 5).map((doc: Seafarer) => ({
          id: doc.id,
          documentNo: doc.documentNo,
          shipName: doc.shipName,
          shipOwner: doc.shipOwner,
          shipIMO: doc.shipIMO,
          securityEndDate: doc.securityEndDate,
          createdAt: doc.dateNREntry, // Using dateNREntry as createdAt
        }))

        setSearchResults(formattedResults)
      } catch (error) {
        console.error("Error searching documents:", error)
        setSearchResults([])
      } finally {
        setIsLoading(false)
      }
    } else {
      setSearchResults([])
      setShowResults(false)
    }
  }

  const handleSelectDocument = (document: ShipDocument) => {
    // Navigate to ship details page using query parameter
    router.push(`/ship?documentNo=${encodeURIComponent(document.documentNo)}`)
  }

  const handleVerifyClick = () => {
    if (searchQuery.trim()) {
      if (searchResults.length > 0) {
        // If there's an exact match, navigate to it
        const exactMatch = searchResults.find((doc) => doc.documentNo.toLowerCase() === searchQuery.toLowerCase())
        if (exactMatch) {
          handleSelectDocument(exactMatch)
        } else {
          // Navigate to first result
          handleSelectDocument(searchResults[0])
        }
      } else {
        // Navigate to ship page with the search query even if no results
        router.push(`/ship?documentNo=${encodeURIComponent(searchQuery.trim())}`)
      }
    }
  }

  const getDocumentStatus = (endDate: string) => {
    const today = new Date()
    const expiryDate = new Date(endDate)
    const daysUntilExpiry = Math.ceil((expiryDate.getTime() - today.getTime()) / (1000 * 60 * 60 * 24))

    if (daysUntilExpiry < 0) {
      return { status: "Expired", color: "destructive" }
    } else if (daysUntilExpiry <= 30) {
      return { status: "Expiring Soon", color: "secondary" }
    } else {
      return { status: "Active", color: "default" }
    }
  }

  const handleInputFocus = () => {
    if (searchQuery.length > 2) {
      setShowResults(true)
    }
  }

  const handleInputBlur = () => {
    // Delay hiding results to allow clicking on them
    setTimeout(() => {
      setShowResults(false)
    }, 200)
  }

  const handleVesselSearch = (e: FormEvent) => {
    e.preventDefault()
    const trimmedImo = imoNumber.trim()
    if (!trimmedImo) return

    window.open(
      `https://shiponearth.online/live-tracking?search=${encodeURIComponent(trimmedImo)}`,
      "_blank",
      "noopener,noreferrer",
    )
    setImoNumber("")
  }

  return (
    <section className="relative bg-gradient-to-b from-primary/90 via-primary/70 to-primary/50">
      <div className="container min-h-[100vh] flex justify-center align-middle relative z-10 py-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white">Verify Your Ship Certification</h1>
            <p className="text-lg text-white/80 max-w-md">
              Enter your certificate number to instantly verify and access your ship documentation.
            </p>

            <div className="max-w-md">
              <div className="flex gap-2">
                <div className="relative flex-1">
                  <Input
                    placeholder="Enter certificate number or ship name..."
                    className="pr-10 bg-white/10 text-white border-white/20 focus-visible:ring-secondary placeholder:text-white/60"
                    value={searchQuery}
                    onChange={(e) => handleSearch(e.target.value)}
                    onFocus={handleInputFocus}
                    onBlur={handleInputBlur}
                  />
                  <Search className="absolute right-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-white/50" />
                </div>
                <Button
                  type="button"
                  className="bg-yellow-500 text-white hover:text-primary hover:bg-white"
                  onClick={handleVerifyClick}
                  disabled={isLoading}
                >
                  {isLoading ? "Searching..." : "Verify"}
                </Button>
              </div>

              {/* Search results sit in layout so they push Track your Vessel down instead of covering it */}
              {showResults && (
                <Card className="mt-2 max-h-56 overflow-y-auto shadow-md">
                  <CardContent className="p-0">
                    {isLoading ? (
                      <div className="p-4 text-center text-muted-foreground">
                        <Search className="h-5 w-5 mx-auto mb-2 animate-spin" />
                        Searching documents...
                      </div>
                    ) : searchResults.length > 0 ? (
                      <ul className="py-2">
                        {searchResults.map((doc) => {
                          const status = getDocumentStatus(doc.securityEndDate)
                          return (
                            <li
                              key={doc.id}
                              className="px-4 py-3 hover:bg-muted cursor-pointer border-b last:border-b-0 transition-colors"
                              onMouseDown={(e) => e.preventDefault()}
                              onClick={() => handleSelectDocument(doc)}
                            >
                              <div className="flex justify-between items-start">
                                <div className="flex-1">
                                  <div className="font-medium text-sm">{doc.documentNo}</div>
                                  <div className="text-xs text-muted-foreground mt-1">{doc.shipName}</div>
                                  <div className="text-xs text-muted-foreground">Owner: {doc.shipOwner}</div>
                                  <div className="text-xs text-muted-foreground">IMO: {doc.shipIMO}</div>
                                </div>
                                <Badge variant={status.color as any} className="text-xs">
                                  {status.status}
                                </Badge>
                              </div>
                            </li>
                          )
                        })}
                      </ul>
                    ) : searchQuery.length > 2 ? (
                      <div className="p-4 text-center text-muted-foreground">
                        <p className="text-sm">No documents found for "{searchQuery}"</p>
                        <p className="text-xs mt-1">Try searching with document number or ship name</p>
                      </div>
                    ) : null}
                  </CardContent>
                </Card>
              )}
            </div>

            {!showResults && (
              <div className="text-white/60 text-sm">
                <p>💡 Start typing a document number or ship name to see suggestions</p>
                <p className="text-xs mt-1">Try: DOC001, DOC002, Ocean Explorer, Atlantic Voyager</p>
              </div>
            )}

            {/* ShipOnEarth Vessel Tracking */}
            <div className="w-full max-w-md rounded-lg border border-gray-200 bg-white p-4 shadow-sm">
              <p className="text-primary font-semibold mb-3">Track your Vessel</p>
              <form onSubmit={handleVesselSearch} className="flex gap-2">
                <div className="relative flex-1">
                  <Input
                    type="text"
                    inputMode="numeric"
                    value={imoNumber}
                    onChange={(e) => setImoNumber(e.target.value)}
                    placeholder="Enter your IMO number"
                    className="pr-10 bg-white text-primary border-gray-200 focus-visible:ring-secondary placeholder:text-muted-foreground"
                  />
                  <Ship className="absolute right-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                </div>
                <Button
                  type="submit"
                  className="bg-yellow-500 text-white hover:bg-yellow-400"
                >
                  Search
                </Button>
              </form>
            </div>
          </div>

          <div className="hidden lg:flex justify-center items-center">
            <div className="hero-ship relative">
              <div className="flex items-center justify-center">
                <img src="/boat3.png" alt="3D Ship Illustration" className="w-[800px] h-[800px] object-contain" />
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="absolute inset-0 bg-[url('/abstract-ocean-waves.png')] opacity-20 bg-cover bg-center mix-blend-overlay"></div>
    </section>
  )
}
