"use client"

import { useEffect, useState } from "react"
import { useParams, useRouter } from "next/navigation"
import { AdminLayout } from "@/components/admin/layout"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { ArrowLeft, Save, Plus, Trash2, AlertCircle } from "lucide-react"
import { toast } from "@/components/ui/use-toast"
import { BASE_API_URL } from "@/components/content"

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
}

export default function EditDocument() {
  const params = useParams()
  const router = useRouter()
  const [document, setDocument] = useState<Document | null>(null)
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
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
      console.error("Error fetching document:", err)
      setError(err instanceof Error ? err.message : "Failed to fetch document")
    } finally {
      setLoading(false)
    }
  }

  const handleInputChange = (field: keyof Document, value: string) => {
    if (!document) return

    setDocument({
      ...document,
      [field]: value,
    })
  }

  const handleAdditionalDocChange = (index: number, field: keyof AdditionalDoc, value: string) => {
    if (!document || !document.additionalDocs) return

    const updatedDocs = [...document.additionalDocs]
    updatedDocs[index] = {
      ...updatedDocs[index],
      [field]: value,
    }

    setDocument({
      ...document,
      additionalDocs: updatedDocs,
    })
  }

  const addAdditionalDoc = () => {
    if (!document) return

    const newDoc: AdditionalDoc = {
      docNo: "",
      docName: "",
    }

    setDocument({
      ...document,
      additionalDocs: [...(document.additionalDocs || []), newDoc],
    })
  }

  const removeAdditionalDoc = (index: number) => {
    if (!document || !document.additionalDocs) return

    const updatedDocs = document.additionalDocs.filter((_, i) => i !== index)
    setDocument({
      ...document,
      additionalDocs: updatedDocs,
    })
  }

  const handleSave = async () => {
    if (!document) return

    try {
      setSaving(true)

      const response = await fetch(`${BASE_API_URL}/add-documents/${documentId}`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(document),
      })

      if (!response.ok) {
        throw new Error(`Failed to update document: ${response.status}`)
      }

      toast({
        title: "Success!",
        description: "Document updated successfully.",
      })

      router.push("/admin/documents/manage")
    } catch (err) {
      console.error("Error updating document:", err)
      toast({
        title: "Error!",
        description: err instanceof Error ? err.message : "Failed to update document",
        variant: "destructive",
      })
    } finally {
      setSaving(false)
    }
  }

  const handleBack = () => {
    router.push("/admin/documents/manage")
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
            <p className="text-muted-foreground mb-4">{error || "Document not found"}</p>
            <Button onClick={handleBack}>
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to Documents
            </Button>
          </div>
        </div>
      </AdminLayout>
    )
  }

  return (
    <AdminLayout>
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-4">
          <Button onClick={handleBack}>
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back
          </Button>
          <div>
            <h1 className="text-3xl font-bold">Edit Document</h1>
            <p className="text-muted-foreground">Document No: {document.documentNo}</p>
          </div>
        </div>
        <Button onClick={handleSave} disabled={saving}>
          <Save className="h-4 w-4 mr-2" />
          {saving ? "Saving..." : "Save Changes"}
        </Button>
      </div>

      <div className="grid gap-6">
        {/* Document Information */}
        <Card>
          <CardHeader>
            <CardTitle>Document Information</CardTitle>
            <CardDescription>Basic document details</CardDescription>
          </CardHeader>
          <CardContent className="grid md:grid-cols-2 gap-4">
            <div>
              <Label htmlFor="documentNo">Document Number</Label>
              <Input
                id="documentNo"
                value={document.documentNo || ""}
                onChange={(e) => handleInputChange("documentNo", e.target.value)}
              />
            </div>
            <div>
              <Label htmlFor="dateNREntry">Date NR Entry</Label>
              <Input
                id="dateNREntry"
                type="date"
                value={document.dateNREntry ? document.dateNREntry.split("T")[0] : ""}
                onChange={(e) => handleInputChange("dateNREntry", e.target.value)}
              />
            </div>
          </CardContent>
        </Card>

        {/* Ship Information */}
        <Card>
          <CardHeader>
            <CardTitle>Ship Information</CardTitle>
            <CardDescription>Details about the ship</CardDescription>
          </CardHeader>
          <CardContent className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            <div>
              <Label htmlFor="shipName">Ship Name</Label>
              <Input
                id="shipName"
                value={document.shipName || ""}
                onChange={(e) => handleInputChange("shipName", e.target.value)}
              />
            </div>
            <div>
              <Label htmlFor="shipOwner">Ship Owner</Label>
              <Input
                id="shipOwner"
                value={document.shipOwner || ""}
                onChange={(e) => handleInputChange("shipOwner", e.target.value)}
              />
            </div>
            <div>
              <Label htmlFor="shipIMO">Ship IMO</Label>
              <Input
                id="shipIMO"
                value={document.shipIMO || ""}
                onChange={(e) => handleInputChange("shipIMO", e.target.value)}
              />
            </div>
            <div>
              <Label htmlFor="shipGRT">Ship GRT</Label>
              <Input
                id="shipGRT"
                value={document.shipGRT || ""}
                onChange={(e) => handleInputChange("shipGRT", e.target.value)}
              />
            </div>
            <div>
              <Label htmlFor="grossTonnage">Gross Tonnage</Label>
              <Input
                id="grossTonnage"
                value={document.grossTonnage || ""}
                onChange={(e) => handleInputChange("grossTonnage", e.target.value)}
              />
            </div>
            <div>
              <Label htmlFor="callSign">Call Sign</Label>
              <Input
                id="callSign"
                value={document.callSign || ""}
                onChange={(e) => handleInputChange("callSign", e.target.value)}
              />
            </div>
            <div className="md:col-span-2 lg:col-span-3">
              <Label htmlFor="portRegistry">Port of Registry</Label>
              <Input
                id="portRegistry"
                value={document.portRegistry || ""}
                onChange={(e) => handleInputChange("portRegistry", e.target.value)}
              />
            </div>
          </CardContent>
        </Card>

        {/* Security & Dates */}
        <Card>
          <CardHeader>
            <CardTitle>Security & Dates</CardTitle>
            <CardDescription>Security certificate validity dates</CardDescription>
          </CardHeader>
          <CardContent className="grid md:grid-cols-2 gap-4">
            <div>
              <Label htmlFor="securityStartDate">Security Start Date</Label>
              <Input
                id="securityStartDate"
                type="date"
                value={document.securityStartDate ? document.securityStartDate.split("T")[0] : ""}
                onChange={(e) => handleInputChange("securityStartDate", e.target.value)}
              />
            </div>
            <div>
              <Label htmlFor="securityEndDate">Security End Date</Label>
              <Input
                id="securityEndDate"
                type="date"
                value={document.securityEndDate ? document.securityEndDate.split("T")[0] : ""}
                onChange={(e) => handleInputChange("securityEndDate", e.target.value)}
              />
            </div>
          </CardContent>
        </Card>

        {/* Insurer Information */}
        <Card>
          <CardHeader>
            <CardTitle>Insurer Information</CardTitle>
            <CardDescription>Insurance provider details</CardDescription>
          </CardHeader>
          <CardContent>
            <div>
              <Label htmlFor="insurerAddress">Insurer Address</Label>
              <Textarea
                id="insurerAddress"
                value={document.insurerAddress || ""}
                onChange={(e) => handleInputChange("insurerAddress", e.target.value)}
                rows={4}
              />
            </div>
          </CardContent>
        </Card>

        {/* Additional Documents */}
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle>Additional Documents</CardTitle>
                <CardDescription>Supporting documents and certificates</CardDescription>
              </div>
              <Button onClick={addAdditionalDoc} size="sm">
                <Plus className="h-4 w-4 mr-2" />
                Add Document
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            {document.additionalDocs && document.additionalDocs.length > 0 ? (
              <div className="space-y-4">
                {document.additionalDocs.map((addDoc, index) => (
                  <div key={index} className="flex items-center gap-4 p-4 border rounded-lg">
                    <div className="flex-1 grid md:grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor={`docNo-${index}`}>Document Number</Label>
                        <Input
                          id={`docNo-${index}`}
                          value={addDoc.docNo || ""}
                          onChange={(e) => handleAdditionalDocChange(index, "docNo", e.target.value)}
                        />
                      </div>
                      <div>
                        <Label htmlFor={`docName-${index}`}>Document Name</Label>
                        <Input
                          id={`docName-${index}`}
                          value={addDoc.docName || ""}
                          onChange={(e) => handleAdditionalDocChange(index, "docName", e.target.value)}
                        />
                      </div>
                    </div>
                    <Button
                      onClick={() => removeAdditionalDoc(index)}
                      variant="outline"
                      size="icon"
                      className="text-destructive hover:text-destructive"
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-muted-foreground text-center py-4">
                No additional documents. Click "Add Document" to add one.
              </p>
            )}
          </CardContent>
        </Card>
      </div>
    </AdminLayout>
  )
}
