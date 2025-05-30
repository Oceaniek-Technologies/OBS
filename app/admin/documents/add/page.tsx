"use client"

import type React from "react"

import { useState } from "react"
import { AdminLayout } from "@/components/admin/layout"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Calendar } from "@/components/ui/calendar"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { format } from "date-fns"
import { CalendarIcon, Plus, Trash2 } from "lucide-react"
import { cn } from "@/lib/utils"
import { BASE_API_URL } from "@/components/content"

interface AdditionalDoc {
  id: number
  docNo: string
  docName: string
}

interface DocumentFormData {
  documentNo: string
  shipName: string
  shipOwner: string
  shipIMO: string
  shipGRT: string
  grossTonnage: string
  callSign: string
  portRegistry: string
  securityStartDate: Date | null
  securityEndDate: Date | null
  insurerAddress: string
  dateNREntry: Date | null
  additionalDocs: AdditionalDoc[]
}

export default function AddDocument() {
  const [date, setDate] = useState<Date | undefined>(new Date())
  const [securityStartDate, setSecurityStartDate] = useState<Date | undefined>()
  const [securityEndDate, setSecurityEndDate] = useState<Date | undefined>()
  const [additionalDocs, setAdditionalDocs] = useState([{ id: 1, docNo: "", docName: "" }])
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitError, setSubmitError] = useState<string | null>(null)

  const addNewDocRow = () => {
    const newId = additionalDocs.length > 0 ? Math.max(...additionalDocs.map((doc) => doc.id)) + 1 : 1
    setAdditionalDocs([...additionalDocs, { id: newId, docNo: "", docName: "" }])
  }

  const removeDocRow = (id: number) => {
    setAdditionalDocs(additionalDocs.filter((doc) => doc.id !== id))
  }

  const updateDocRow = (id: number, field: "docNo" | "docName", value: string) => {
    setAdditionalDocs(additionalDocs.map((doc) => (doc.id === id ? { ...doc, [field]: value } : doc)))
  }

  const collectFormData = (formElement: HTMLFormElement): DocumentFormData => {
    const formData = new FormData(formElement)
    
    return {
      documentNo: formData.get('documentNo') as string,
      shipName: formData.get('shipName') as string,
      shipOwner: formData.get('shipOwner') as string,
      shipIMO: formData.get('shipIMO') as string,
      shipGRT: formData.get('shipGRT') as string,
      grossTonnage: formData.get('grossTonnage') as string,
      callSign: formData.get('callSign') as string,
      portRegistry: formData.get('portRegistry') as string,
      securityStartDate: securityStartDate || null,
      securityEndDate: securityEndDate || null,
      insurerAddress: formData.get('insurerAddress') as string,
      dateNREntry: date || null,
      additionalDocs: additionalDocs.filter(doc => doc.docNo || doc.docName) // Only include non-empty docs
    }
  }

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setIsSubmitting(true)
    setSubmitError(null)

    try {
      const formData = collectFormData(e.currentTarget)
      
      // Validate required fields
      if (!formData.documentNo.trim()) {
        throw new Error('Document number is required')
      }

      // Send data to API
      const response = await fetch(`${BASE_API_URL}/add-documents`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          ...formData,
          // Convert dates to ISO strings for API
          securityStartDate: formData.securityStartDate?.toISOString(),
          securityEndDate: formData.securityEndDate?.toISOString(),
          dateNREntry: formData.dateNREntry?.toISOString(),
        }),
      })

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}))
        throw new Error(errorData.message || `Server error: ${response.status}`)
      }

      const result = await response.json()
      
      // Success - you might want to redirect or show success message
      alert('Document added successfully!')
      
      // Optional: Reset form or redirect
      // window.location.href = '/admin/documents' // Redirect to documents list
      // Or reset the form:
      // e.currentTarget.reset()
      // setDate(new Date())
      // setSecurityStartDate(undefined)
      // setSecurityEndDate(undefined)
      // setAdditionalDocs([{ id: 1, docNo: "", docName: "" }])

    } catch (error) {
      console.error('Error submitting document:', error)
      setSubmitError(error instanceof Error ? error.message : 'An unexpected error occurred')
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <AdminLayout>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-3xl font-bold">Add New Document</h1>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Document Information</CardTitle>
          <CardDescription>Enter the details for the new ship document</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-6">
            {submitError && (
              <div className="bg-destructive/10 border border-destructive text-destructive px-4 py-3 rounded">
                {submitError}
              </div>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              <div className="space-y-2">
                <Label htmlFor="documentNo">
                  Document No. <span className="text-destructive">*</span>
                </Label>
                <Input 
                  id="documentNo" 
                  name="documentNo"
                  placeholder="Enter document number" 
                  required 
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="shipName">Ship Name</Label>
                <Input 
                  id="shipName" 
                  name="shipName"
                  placeholder="Enter ship name" 
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="shipOwner">Ship Owner Name</Label>
                <Input 
                  id="shipOwner" 
                  name="shipOwner"
                  placeholder="Enter ship owner name" 
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="shipIMO">Ship IMO Number</Label>
                <Input 
                  id="shipIMO" 
                  name="shipIMO"
                  placeholder="Enter IMO number" 
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="shipGRT">Ship GRT</Label>
                <Input 
                  id="shipGRT" 
                  name="shipGRT"
                  placeholder="Enter GRT" 
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="grossTonnage">Gross Tonnage</Label>
                <Input 
                  id="grossTonnage" 
                  name="grossTonnage"
                  placeholder="Enter gross tonnage" 
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="callSign">Call Sign</Label>
                <Input 
                  id="callSign" 
                  name="callSign"
                  placeholder="Enter call sign" 
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="portRegistry">Port of Registry</Label>
                <Input 
                  id="portRegistry" 
                  name="portRegistry"
                  placeholder="Enter port of registry" 
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="securityStartDate">Security Start Date</Label>
                <Popover>
                  <PopoverTrigger asChild>
                    <Button
                      type="button"
                      variant="outline"
                      className={cn(
                        "w-full justify-start text-left font-normal",
                        !securityStartDate && "text-muted-foreground",
                      )}
                    >
                      <CalendarIcon className="mr-2 h-4 w-4" />
                      {securityStartDate ? format(securityStartDate, "PPP") : "Select date"}
                    </Button>
                  </PopoverTrigger>
                  <PopoverContent className="w-auto p-0">
                    <Calendar mode="single" selected={securityStartDate} onSelect={setSecurityStartDate} initialFocus />
                  </PopoverContent>
                </Popover>
              </div>

              <div className="space-y-2">
                <Label htmlFor="securityEndDate">Security End Date</Label>
                <Popover>
                  <PopoverTrigger asChild>
                    <Button
                      type="button"
                      variant="outline"
                      className={cn(
                        "w-full justify-start text-left font-normal",
                        !securityEndDate && "text-muted-foreground",
                      )}
                    >
                      <CalendarIcon className="mr-2 h-4 w-4" />
                      {securityEndDate ? format(securityEndDate, "PPP") : "Select date"}
                    </Button>
                  </PopoverTrigger>
                  <PopoverContent className="w-auto p-0">
                    <Calendar mode="single" selected={securityEndDate} onSelect={setSecurityEndDate} initialFocus />
                  </PopoverContent>
                </Popover>
              </div>

              <div className="space-y-2 md:col-span-2">
                <Label htmlFor="insurerAddress">Insurer Address</Label>
                <Textarea 
                  id="insurerAddress" 
                  name="insurerAddress"
                  placeholder="Enter insurer address" 
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="dateNREntry">Date of NR Entry</Label>
                <Popover>
                  <PopoverTrigger asChild>
                    <Button 
                      type="button"
                      variant="outline" 
                      className={cn("w-full justify-start text-left font-normal")}
                    >
                      <CalendarIcon className="mr-2 h-4 w-4" />
                      {date ? format(date, "PPP") : "Select date"}
                    </Button>
                  </PopoverTrigger>
                  <PopoverContent className="w-auto p-0">
                    <Calendar mode="single" selected={date} onSelect={setDate} initialFocus />
                  </PopoverContent>
                </Popover>
              </div>
            </div>

            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-medium">Additional Documents</h3>
                <Button type="button" variant="outline" size="sm" onClick={addNewDocRow}>
                  <Plus className="h-4 w-4 mr-2" />
                  Add Row
                </Button>
              </div>

              {additionalDocs.map((doc) => (
                <div key={doc.id} className="grid grid-cols-1 md:grid-cols-2 gap-4 items-end">
                  <div className="space-y-2">
                    <Label htmlFor={`docNo-${doc.id}`}>Document No.</Label>
                    <Input
                      id={`docNo-${doc.id}`}
                      placeholder="Enter document number"
                      value={doc.docNo}
                      onChange={(e) => updateDocRow(doc.id, "docNo", e.target.value)}
                    />
                  </div>
                  <div className="flex gap-2 items-end">
                    <div className="flex-1 space-y-2">
                      <Label htmlFor={`docName-${doc.id}`}>Document Name</Label>
                      <Input
                        id={`docName-${doc.id}`}
                        placeholder="Enter document name"
                        value={doc.docName}
                        onChange={(e) => updateDocRow(doc.id, "docName", e.target.value)}
                      />
                    </div>
                    <Button type="button" variant="ghost" size="icon" onClick={() => removeDocRow(doc.id)}>
                      <Trash2 className="h-4 w-4 text-destructive" />
                    </Button>
                  </div>
                </div>
              ))}
            </div>

            <CardFooter className="flex justify-end gap-2 px-0">
              <Button type="button" variant="outline">Cancel</Button>
              <Button type="submit" disabled={isSubmitting}>
                {isSubmitting ? 'Submitting...' : 'Submit'}
              </Button>
            </CardFooter>
          </form>
        </CardContent>
      </Card>
    </AdminLayout>
  )
}