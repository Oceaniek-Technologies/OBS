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

export default function AddDocument() {
  const [date, setDate] = useState<Date | undefined>(new Date())
  const [securityStartDate, setSecurityStartDate] = useState<Date | undefined>()
  const [securityEndDate, setSecurityEndDate] = useState<Date | undefined>()
  const [additionalDocs, setAdditionalDocs] = useState([{ id: 1, docNo: "", docName: "" }])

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

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // In a real app, you would submit the form data to your backend
    alert("Document added successfully!")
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
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              <div className="space-y-2">
                <Label htmlFor="documentNo">
                  Document No. <span className="text-destructive">*</span>
                </Label>
                <Input id="documentNo" placeholder="Enter document number" required />
              </div>

              <div className="space-y-2">
                <Label htmlFor="shipName">Ship Name</Label>
                <Input id="shipName" placeholder="Enter ship name" />
              </div>

              <div className="space-y-2">
                <Label htmlFor="shipOwner">Ship Owner Name</Label>
                <Input id="shipOwner" placeholder="Enter ship owner name" />
              </div>

              <div className="space-y-2">
                <Label htmlFor="shipIMO">Ship IMO Number</Label>
                <Input id="shipIMO" placeholder="Enter IMO number" />
              </div>

              <div className="space-y-2">
                <Label htmlFor="shipGRT">Ship GRT</Label>
                <Input id="shipGRT" placeholder="Enter GRT" />
              </div>

              <div className="space-y-2">
                <Label htmlFor="grossTonnage">Gross Tonnage</Label>
                <Input id="grossTonnage" placeholder="Enter gross tonnage" />
              </div>

              <div className="space-y-2">
                <Label htmlFor="callSign">Call Sign</Label>
                <Input id="callSign" placeholder="Enter call sign" />
              </div>

              <div className="space-y-2">
                <Label htmlFor="portRegistry">Port of Registry</Label>
                <Input id="portRegistry" placeholder="Enter port of registry" />
              </div>

              <div className="space-y-2">
                <Label htmlFor="securityStartDate">Security Start Date</Label>
                <Popover>
                  <PopoverTrigger asChild>
                    <Button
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
                <Textarea id="insurerAddress" placeholder="Enter insurer address" />
              </div>

              <div className="space-y-2">
                <Label htmlFor="dateNREntry">Date of NR Entry</Label>
                <Popover>
                  <PopoverTrigger asChild>
                    <Button variant="outline" className={cn("w-full justify-start text-left font-normal")}>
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
          </form>
        </CardContent>
        <CardFooter className="flex justify-end gap-2">
          <Button variant="outline">Cancel</Button>
          <Button onClick={handleSubmit}>Submit</Button>
        </CardFooter>
      </Card>
    </AdminLayout>
  )
}
