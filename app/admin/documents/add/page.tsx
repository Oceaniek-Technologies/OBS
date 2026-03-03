"use client"

import type React from "react"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { createDocument } from "@/services/payload-api"
import AdminLayout from "@/components/admin/layout"
import { Plus, Trash2 } from "lucide-react"
import { Alert, AlertDescription } from "@/components/ui/alert"

export default function AddDocumentPage() {
  const router = useRouter()
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")
  const [additionalDocs, setAdditionalDocs] = useState([{ docNo: "", docName: "" }])

  const [formData, setFormData] = useState({
    documentNo: "",
    shipName: "",
    shipOwner: "",
    shipIMO: "",
    shipGRT: "",
    grossTonnage: "",
    callSign: "",
    portRegistry: "",
    securityStartDate: "",
    securityEndDate: "",
    insurerAddress: "",
    dateNREntry: new Date().toISOString().split("T")[0],
  })

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleAdditionalDocChange = (index: number, field: string, value: string) => {
    const updatedDocs = [...additionalDocs]
    updatedDocs[index] = { ...updatedDocs[index], [field]: value }
    setAdditionalDocs(updatedDocs)
  }

  const addAdditionalDoc = () => {
    setAdditionalDocs([...additionalDocs, { docNo: "", docName: "" }])
  }

  const removeAdditionalDoc = (index: number) => {
    const updatedDocs = additionalDocs.filter((_, i) => i !== index)
    setAdditionalDocs(updatedDocs)
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError("")

    try {
      // Filter out empty additional docs
      const filteredAdditionalDocs = additionalDocs.filter(
        (doc) => doc.docNo.trim() !== "" && doc.docName.trim() !== "",
      )

      await createDocument({
        ...formData,
        additionalDocs: filteredAdditionalDocs.length > 0 ? filteredAdditionalDocs : undefined,
      })

      router.push("/admin/documents/manage")
    } catch (err) {
      console.error("Error creating document:", err)
      setError("Failed to create document. Please try again.")
    } finally {
      setLoading(false)
    }
  }

  return (
    <AdminLayout>
      <div className="space-y-6">
        <h1 className="text-3xl font-bold">Add New Document</h1>

        {error && (
          <Alert variant="destructive">
            <AlertDescription>{error}</AlertDescription>
          </Alert>
        )}

        <form onSubmit={handleSubmit}>
          <Card>
            <CardHeader>
              <CardTitle>Ship Information</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="documentNo">Document Number</Label>
                  <Input
                    id="documentNo"
                    name="documentNo"
                    value={formData.documentNo}
                    onChange={handleChange}
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="shipName">Ship Name</Label>
                  <Input id="shipName" name="shipName" value={formData.shipName} onChange={handleChange} required />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="shipOwner">Ship Owner</Label>
                  <Input id="shipOwner" name="shipOwner" value={formData.shipOwner} onChange={handleChange} required />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="shipIMO">Ship IMO</Label>
                  <Input id="shipIMO" name="shipIMO" value={formData.shipIMO} onChange={handleChange} required />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="shipGRT">Ship GRT</Label>
                  <Input id="shipGRT" name="shipGRT" value={formData.shipGRT} onChange={handleChange} required />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="grossTonnage">Gross Tonnage</Label>
                  <Input
                    id="grossTonnage"
                    name="grossTonnage"
                    value={formData.grossTonnage}
                    onChange={handleChange}
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="callSign">Call Sign</Label>
                  <Input id="callSign" name="callSign" value={formData.callSign} onChange={handleChange} required />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="portRegistry">Port Registry</Label>
                  <Textarea
                    id="portRegistry"
                    name="portRegistry"
                    value={formData.portRegistry}
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="mt-6">
            <CardHeader>
              <CardTitle>Security Information</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="securityStartDate">Security Start Date</Label>
                  <Input
                    id="securityStartDate"
                    name="securityStartDate"
                    type="date"
                    value={formData.securityStartDate}
                    onChange={handleChange}
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="securityEndDate">Security End Date</Label>
                  <Input
                    id="securityEndDate"
                    name="securityEndDate"
                    type="date"
                    value={formData.securityEndDate}
                    onChange={handleChange}
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="insurerAddress">Insurer Address</Label>
                  <Input
                    id="insurerAddress"
                    name="insurerAddress"
                    value={formData.insurerAddress}
                    onChange={handleChange}
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="dateNREntry">Date NR Entry</Label>
                  <Input
                    id="dateNREntry"
                    name="dateNREntry"
                    type="date"
                    value={formData.dateNREntry}
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="mt-6">
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle>Additional Documents</CardTitle>
              <Button type="button" variant="outline" onClick={addAdditionalDoc}>
                <Plus className="h-4 w-4 mr-2" /> Add Document
              </Button>
            </CardHeader>
            <CardContent>
              {additionalDocs.map((doc, index) => (
                <div key={index} className="flex items-end gap-4 mb-4">
                  <div className="flex-1 space-y-2">
                    <Label htmlFor={`docNo-${index}`}>Document Type</Label>
                    <Input
                      id={`docNo-${index}`}
                      value={doc.docNo}
                      onChange={(e) => handleAdditionalDocChange(index, "docNo", e.target.value)}
                    />
                  </div>
                  <div className="flex-1 space-y-2">
                    <Label htmlFor={`docName-${index}`}>Name</Label>
                    <Input
                      id={`docName-${index}`}
                      value={doc.docName}
                      onChange={(e) => handleAdditionalDocChange(index, "docName", e.target.value)}
                    />
                  </div>
                  <Button
                    type="button"
                    variant="outline"
                    size="icon"
                    onClick={() => removeAdditionalDoc(index)}
                    className="mb-0.5"
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              ))}
            </CardContent>
          </Card>

          <div className="mt-6 flex justify-end gap-4">
            <Button type="button" variant="outline" onClick={() => router.push("/admin/documents/manage")}>
              Cancel
            </Button>
            <Button type="submit" disabled={loading}>
              {loading ? "Saving..." : "Save Document"}
            </Button>
          </div>
        </form>
      </div>
    </AdminLayout>
  )
}
