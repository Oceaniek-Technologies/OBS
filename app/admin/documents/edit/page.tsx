"use client"

import type React from "react"

import { Suspense, useEffect, useState } from "react"
import { useRouter, useSearchParams } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { fetchDocumentById, updateDocument, type Seafarer } from "@/services/payload-api"
import AdminLayout from "@/components/admin/layout"
import { Plus, Trash2, Save, ArrowLeft } from "lucide-react"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Skeleton } from "@/components/ui/skeleton"

function EditDocumentContent() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const id = searchParams.get("id")

  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState("")
  const [success, setSuccess] = useState(false)
  const [document, setDocument] = useState<Seafarer | null>(null)
  const [additionalDocs, setAdditionalDocs] = useState<{ docNo: string; docName: string }[]>([])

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
    dateNREntry: "",
  })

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

        // Format dates for input fields
        const formatDate = (dateString: string) => {
          const date = new Date(dateString)
          return date.toISOString().split("T")[0]
        }

        setFormData({
          documentNo: doc.documentNo,
          shipName: doc.shipName,
          shipOwner: doc.shipOwner,
          shipIMO: doc.shipIMO,
          shipGRT: doc.shipGRT,
          grossTonnage: doc.grossTonnage,
          callSign: doc.callSign,
          portRegistry: doc.portRegistry,
          securityStartDate: formatDate(doc.securityStartDate),
          securityEndDate: formatDate(doc.securityEndDate),
          insurerAddress: doc.insurerAddress,
          dateNREntry: formatDate(doc.dateNREntry),
        })

        setAdditionalDocs(doc.additionalDocs || [{ docNo: "", docName: "" }])
      } catch (err) {
        console.error("Error fetching document:", err)
        setError("Failed to load document. Please try again.")
      } finally {
        setLoading(false)
      }
    }

    fetchDocument()
  }, [id, router])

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
    if (!document) return

    setSaving(true)
    setError("")
    setSuccess(false)

    try {
      // Filter out empty additional docs
      const filteredAdditionalDocs = additionalDocs.filter(
        (doc) => doc.docNo.trim() !== "" && doc.docName.trim() !== "",
      )

      await updateDocument(document.id, {
        ...formData,
        additionalDocs: filteredAdditionalDocs.length > 0 ? filteredAdditionalDocs : [],
      })

      setSuccess(true)
      setTimeout(() => {
        router.push("/admin/documents/manage")
      }, 1500)
    } catch (err) {
      console.error("Error updating document:", err)
      setError("Failed to update document. Please try again.")
    } finally {
      setSaving(false)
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
        <Skeleton className="h-64" />
      </div>
    )
  }

  if (!document) {
    return (
      <div className="text-center py-12">
        <div className="max-w-md mx-auto">
          <h1 className="text-2xl font-bold mb-4">Document Not Found</h1>
          <p className="text-muted-foreground mb-6">The document you're trying to edit doesn't exist.</p>
          <Button onClick={() => router.push("/admin/documents/manage")} className="w-full sm:w-auto">
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Documents
          </Button>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold">Edit Document</h1>
          <p className="text-muted-foreground mt-1">Update ship certification information</p>
        </div>
        <Button variant="outline" onClick={() => router.push("/admin/documents/manage")} className="w-full sm:w-auto">
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back to Documents
        </Button>
      </div>

      {/* Alerts */}
      {error && (
        <Alert variant="destructive">
          <AlertDescription>{error}</AlertDescription>
        </Alert>
      )}

      {success && (
        <Alert className="border-green-200 bg-green-50">
          <AlertDescription className="text-green-800">Document updated successfully! Redirecting...</AlertDescription>
        </Alert>
      )}

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Ship Information */}
        <Card className="overflow-hidden">
          <CardHeader className="bg-gradient-to-r from-blue-50 to-blue-100">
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
          <CardContent className="p-6 space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <Label htmlFor="documentNo" className="text-sm font-medium">
                  Document Number *
                </Label>
                <Input
                  id="documentNo"
                  name="documentNo"
                  value={formData.documentNo}
                  onChange={handleChange}
                  required
                  className="h-11"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="shipName" className="text-sm font-medium">
                  Ship Name *
                </Label>
                <Input
                  id="shipName"
                  name="shipName"
                  value={formData.shipName}
                  onChange={handleChange}
                  required
                  className="h-11"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="shipOwner" className="text-sm font-medium">
                  Ship Owner *
                </Label>
                <Input
                  id="shipOwner"
                  name="shipOwner"
                  value={formData.shipOwner}
                  onChange={handleChange}
                  required
                  className="h-11"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="shipIMO" className="text-sm font-medium">
                  Ship IMO *
                </Label>
                <Input
                  id="shipIMO"
                  name="shipIMO"
                  value={formData.shipIMO}
                  onChange={handleChange}
                  required
                  className="h-11"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="shipGRT" className="text-sm font-medium">
                  Ship GRT *
                </Label>
                <Input
                  id="shipGRT"
                  name="shipGRT"
                  value={formData.shipGRT}
                  onChange={handleChange}
                  required
                  className="h-11"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="grossTonnage" className="text-sm font-medium">
                  Gross Tonnage *
                </Label>
                <Input
                  id="grossTonnage"
                  name="grossTonnage"
                  value={formData.grossTonnage}
                  onChange={handleChange}
                  required
                  className="h-11"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="callSign" className="text-sm font-medium">
                  Call Sign *
                </Label>
                <Input
                  id="callSign"
                  name="callSign"
                  value={formData.callSign}
                  onChange={handleChange}
                  required
                  className="h-11"
                />
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="portRegistry" className="text-sm font-medium">
                Port Registry *
              </Label>
              <Textarea
                id="portRegistry"
                name="portRegistry"
                value={formData.portRegistry}
                onChange={handleChange}
                required
                rows={3}
                className="resize-none"
              />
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
              <div className="space-y-2">
                <Label htmlFor="securityStartDate" className="text-sm font-medium">
                  Security Start Date *
                </Label>
                <Input
                  id="securityStartDate"
                  name="securityStartDate"
                  type="date"
                  value={formData.securityStartDate}
                  onChange={handleChange}
                  required
                  className="h-11"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="securityEndDate" className="text-sm font-medium">
                  Security End Date *
                </Label>
                <Input
                  id="securityEndDate"
                  name="securityEndDate"
                  type="date"
                  value={formData.securityEndDate}
                  onChange={handleChange}
                  required
                  className="h-11"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="dateNREntry" className="text-sm font-medium">
                  Date NR Entry *
                </Label>
                <Input
                  id="dateNREntry"
                  name="dateNREntry"
                  type="date"
                  value={formData.dateNREntry}
                  onChange={handleChange}
                  required
                  className="h-11"
                />
              </div>
            </div>
            <div className="space-y-2 mt-6">
              <Label htmlFor="insurerAddress" className="text-sm font-medium">
                Insurer Address *
              </Label>
              <Textarea
                id="insurerAddress"
                name="insurerAddress"
                value={formData.insurerAddress}
                onChange={handleChange}
                required
                rows={3}
                className="resize-none"
              />
            </div>
          </CardContent>
        </Card>

        {/* Additional Documents */}
        <Card className="overflow-hidden">
          <CardHeader className="bg-gradient-to-r from-purple-50 to-purple-100">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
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
              <Button type="button" variant="outline" onClick={addAdditionalDoc} size="sm" className="w-full sm:w-auto">
                <Plus className="h-4 w-4 mr-2" /> Add Document
              </Button>
            </div>
          </CardHeader>
          <CardContent className="p-6">
            <div className="space-y-4">
              {additionalDocs.map((doc, index) => (
                <div key={index} className="flex flex-col sm:flex-row gap-4 p-4 border rounded-lg bg-slate-50">
                  <div className="flex-1 space-y-2">
                    <Label htmlFor={`docNo-${index}`} className="text-sm font-medium">
                      Document Type
                    </Label>
                    <Input
                      id={`docNo-${index}`}
                      value={doc.docNo}
                      onChange={(e) => handleAdditionalDocChange(index, "docNo", e.target.value)}
                      placeholder="e.g., CERT001"
                      className="h-11"
                    />
                  </div>
                  <div className="flex-1 space-y-2">
                    <Label htmlFor={`docName-${index}`} className="text-sm font-medium">
                      Document Name
                    </Label>
                    <Input
                      id={`docName-${index}`}
                      value={doc.docName}
                      onChange={(e) => handleAdditionalDocChange(index, "docName", e.target.value)}
                      placeholder="e.g., Safety Certificate"
                      className="h-11"
                    />
                  </div>
                  <div className="flex items-end">
                    <Button
                      type="button"
                      variant="outline"
                      size="icon"
                      onClick={() => removeAdditionalDoc(index)}
                      className="h-11 w-11 text-red-600 hover:text-red-700 hover:bg-red-50"
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row justify-end gap-4 pt-6">
          <Button
            type="button"
            variant="outline"
            onClick={() => router.push("/admin/documents/manage")}
            className="w-full sm:w-auto"
          >
            Cancel
          </Button>
          <Button type="submit" disabled={saving} className="w-full sm:w-auto">
            {saving ? (
              <>
                <div className="animate-spin rounded-full h-4 w-4 border-2 border-white border-t-transparent mr-2" />
                Saving...
              </>
            ) : (
              <>
                <Save className="h-4 w-4 mr-2" />
                Update Document
              </>
            )}
          </Button>
        </div>
      </form>
    </div>
  )
}

export default function EditDocumentPage() {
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
            <Skeleton className="h-64" />
          </div>
        }
      >
        <EditDocumentContent />
      </Suspense>
    </AdminLayout>
  )
}
