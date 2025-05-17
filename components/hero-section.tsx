"use client"

import { useState } from "react"
import { Search } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent } from "@/components/ui/card"
import {
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command"
import { Navbar } from "./navbar"

// Mock data for demonstration
const mockCertificates = [
  { id: "35125002AFS", shipName: "ALBA", owner: "CRYSTAL GAS INC." },
  { id: "2501242000AFS", shipName: "GLOBA DOMINANCE", owner: "ALEX SHIP MANAGEMENT" },
  { id: "1402724AFS", shipName: "WINDWARD SPIRIT", owner: "RAMONA SHIPPING LINES INC." },
  { id: "1402720AFS", shipName: "GLOBAL MAHARANI", owner: "CELESTIAL TIDE SHIPPING INC." },
  { id: "1402725DOC", shipName: "SILVER BAINE", owner: "EVEREST SHIPPING LINES INC." },
]

export function HeroSection() {
  const [open, setOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState("")
  const [searchResults, setSearchResults] = useState<typeof mockCertificates>([])
  const [selectedCertificate, setSelectedCertificate] = useState<(typeof mockCertificates)[0] | null>(null)

  const handleSearch = (query: string) => {
    setSearchQuery(query)
    if (query.length > 2) {
      const results = mockCertificates.filter(
        (cert) =>
          cert.id.toLowerCase().includes(query.toLowerCase()) ||
          cert.shipName.toLowerCase().includes(query.toLowerCase()),
      )
      setSearchResults(results)
    } else {
      setSearchResults([])
    }
  }

  const handleSelectCertificate = (certificate: (typeof mockCertificates)[0]) => {
    setSelectedCertificate(certificate)
    setOpen(false)
  }

  return (
    <section className="relative   bg-gradient-to-b from-primary/90 via-primary/70 to-primary/50">
      <Navbar/>
      <div className="container  h-[100vh] flex justify-center align-middle relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white">Verify Your Ship Certification</h1>
            <p className="text-lg text-white/80 max-w-md">
              Enter your certificate number to instantly verify and access your ship documentation.
            </p>

            <div className="relative max-w-md">
              <div className="flex gap-2">
                <div className="relative flex-1">
                  <Input
                    placeholder="Enter certificate number..."
                    className="pr-10 bg-white/10 text-white border-white/20 focus-visible:ring-secondary"
                    value={searchQuery}
                    onChange={(e) => handleSearch(e.target.value)}
                    onClick={() => setOpen(true)}
                  />
                  <Search className="absolute right-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-white/50" />
                </div>
                <Button className="bg-yellow-500 text-white hover:text-primary hover:bg-white" onClick={() => setOpen(true)}>
                  Verify
                </Button>
              </div>

              {searchResults.length > 0 && !open && (
                <Card className="absolute top-full left-0 right-0 mt-1 z-50">
                  <CardContent className="p-0">
                    <ul className="py-2">
                      {searchResults.map((cert) => (
                        <li
                          key={cert.id}
                          className="px-4 py-2 hover:bg-muted cursor-pointer"
                          onClick={() => handleSelectCertificate(cert)}
                        >
                          <div className="font-medium">{cert.id}</div>
                          <div className="text-sm text-muted-foreground">
                            {cert.shipName} - {cert.owner}
                          </div>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              )}
            </div>

            {selectedCertificate && (
              <Card className="">
                <CardContent className="p-4 text-white">
                  <h3 className="font-bold text-lg mb-2">Certificate Details</h3>
                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <p className="text-white/60 text-sm">Document No.</p>
                      <p>{selectedCertificate.id}</p>
                    </div>
                    <div>
                      <p className="text-white/60 text-sm">Ship Name</p>
                      <p>{selectedCertificate.shipName}</p>
                    </div>
                    <div>
                      <p className="text-white/60 text-sm">Owner</p>
                      <p>{selectedCertificate.owner}</p>
                    </div>
                    <div>
                      <Button variant="outline" size="sm" className="mt-2 border-white/20 text-white hover:bg-white/10">
                        View Full Details
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            )}
          </div>

          <div className="hidden lg:flex justify-center items-center">
            <div className="hero-ship relative">
              <div className=" flex items-center justify-center">
                <img
                  src="/boat3.png"
                  alt="3D Ship Illustration"
                  className="w-[800px] h-[800px] object-contain"
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      <CommandDialog open={open} onOpenChange={setOpen}>
        <CommandInput
          placeholder="Search for certificate number or ship name..."
          value={searchQuery}
          onValueChange={handleSearch}
        />
        <CommandList>
          <CommandEmpty>No results found.</CommandEmpty>
          <CommandGroup heading="Certificates">
            {searchResults.map((cert) => (
              <CommandItem key={cert.id} onSelect={() => handleSelectCertificate(cert)}>
                <div>
                  <div className="font-medium">{cert.id}</div>
                  <div className="text-sm text-muted-foreground">
                    {cert.shipName} - {cert.owner}
                  </div>
                </div>
              </CommandItem>
            ))}
          </CommandGroup>
        </CommandList>
      </CommandDialog>

      <div className="absolute inset-0 bg-[url('/abstract-ocean-waves.png')] opacity-20 bg-cover bg-center mix-blend-overlay"></div>
    </section>
  )
}
