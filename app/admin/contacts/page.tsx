"use client"

import { useEffect, useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogHeader, AlertDialogTitle } from "@/components/ui/alert-dialog"
import { fetchContactMessages, deleteContactMessage, type ContactMessage } from "@/services/payload-api"
import AdminLayout from "@/components/admin/layout"
import { Skeleton } from "@/components/ui/skeleton"
import { Mail, MessageSquare, Clock, User, Search, Trash2 } from "lucide-react"
import { Input } from "@/components/ui/input"

export default function ContactsPage() {
  const [contacts, setContacts] = useState<ContactMessage[]>([])
  const [filteredContacts, setFilteredContacts] = useState<ContactMessage[]>([])
  const [loading, setLoading] = useState(true)
  const [searchQuery, setSearchQuery] = useState("")
  const [error, setError] = useState<string>("")
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false)
  const [contactToDelete, setContactToDelete] = useState<string | null>(null)
  const [deleting, setDeleting] = useState(false)

  useEffect(() => {
    const loadContacts = async () => {
      try {
        console.log("[v0] Fetching contact messages...")
        const contactData = await fetchContactMessages()
        console.log("[v0] Contact messages loaded:", contactData.length)
        setContacts(contactData)
        setFilteredContacts(contactData)
        setError("")
      } catch (error) {
        console.error("[v0] Error loading contacts:", error)
        setError(error instanceof Error ? error.message : "Failed to load contact messages")
        setContacts([])
        setFilteredContacts([])
      } finally {
        setLoading(false)
      }
    }

    loadContacts()
  }, [])

  useEffect(() => {
    if (searchQuery.trim() === "") {
      setFilteredContacts(contacts)
    } else {
      const filtered = contacts.filter(
        (contact) =>
          contact.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          contact.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
          contact.subject.toLowerCase().includes(searchQuery.toLowerCase()) ||
          contact.message.toLowerCase().includes(searchQuery.toLowerCase()),
      )
      setFilteredContacts(filtered)
    }
  }, [searchQuery, contacts])

  const formatDateTime = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    })
  }

  const handleDeleteClick = (id: string) => {
    setContactToDelete(id)
    setDeleteDialogOpen(true)
  }

  const confirmDelete = async () => {
    if (contactToDelete) {
      setDeleting(true)
      try {
        console.log("[v0] Deleting contact:", contactToDelete)
        await deleteContactMessage(contactToDelete)
        setContacts(contacts.filter((contact) => contact.id !== contactToDelete))
        setFilteredContacts(filteredContacts.filter((contact) => contact.id !== contactToDelete))
        console.log("[v0] Contact deleted successfully")
      } catch (error) {
        console.error("[v0] Error deleting contact:", error)
        setError(error instanceof Error ? error.message : "Failed to delete contact")
      } finally {
        setDeleting(false)
        setDeleteDialogOpen(false)
        setContactToDelete(null)
      }
    }
  }

  if (loading) {
    return (
      <AdminLayout>
        <div className="space-y-6">
          <Skeleton className="h-10 w-64" />
          <Skeleton className="h-32" />
          <div className="grid gap-4">
            {[...Array(5)].map((_, i) => (
              <Skeleton key={i} className="h-32" />
            ))}
          </div>
        </div>
      </AdminLayout>
    )
  }

  return (
    <AdminLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
      <div>
            <h1 className="text-2xl sm:text-3xl font-bold">Contact Messages</h1>
            <p className="text-muted-foreground mt-1">Manage customer inquiries and support requests</p>
          </div>
          {error && (
            <div className="text-red-600 text-sm font-medium">
              Error: {error}
            </div>
          )}
          <div className="text-sm text-muted-foreground">
            Total Messages: <span className="font-medium">{contacts.length}</span>
          </div>
        </div>

        {/* Search */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Search className="h-5 w-5" />
              Search Messages
            </CardTitle>
          </CardHeader>
          <CardContent>
            <Input
              placeholder="Search by name, email, subject, or message..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="max-w-md"
            />
          </CardContent>
        </Card>

        {/* Stats */}
        <div className="grid gap-4 md:grid-cols-3">
          <Card className="overflow-hidden">
            <CardHeader className="flex flex-row items-center justify-between pb-2 bg-gradient-to-r from-blue-50 to-blue-100">
              <CardTitle className="text-sm font-medium">Total Messages</CardTitle>
              <div className="p-2 rounded-lg bg-blue-100">
                <MessageSquare className="h-4 w-4 text-blue-600" />
              </div>
            </CardHeader>
            <CardContent className="pt-4">
              <div className="text-2xl font-bold">{contacts.length}</div>
              <p className="text-xs text-muted-foreground mt-1">All time</p>
            </CardContent>
          </Card>

          <Card className="overflow-hidden">
            <CardHeader className="flex flex-row items-center justify-between pb-2 bg-gradient-to-r from-green-50 to-green-100">
              <CardTitle className="text-sm font-medium">This Week</CardTitle>
              <div className="p-2 rounded-lg bg-green-100">
                <Clock className="h-4 w-4 text-green-600" />
              </div>
            </CardHeader>
            <CardContent className="pt-4">
              <div className="text-2xl font-bold">
                {
                  contacts.filter((contact) => {
                    const contactDate = new Date(contact.createdAt)
                    const weekAgo = new Date()
                    weekAgo.setDate(weekAgo.getDate() - 7)
                    return contactDate >= weekAgo
                  }).length
                }
              </div>
              <p className="text-xs text-muted-foreground mt-1">Last 7 days</p>
            </CardContent>
          </Card>

          <Card className="overflow-hidden">
            <CardHeader className="flex flex-row items-center justify-between pb-2 bg-gradient-to-r from-purple-50 to-purple-100">
              <CardTitle className="text-sm font-medium">Today</CardTitle>
              <div className="p-2 rounded-lg bg-purple-100">
                <Mail className="h-4 w-4 text-purple-600" />
              </div>
            </CardHeader>
            <CardContent className="pt-4">
              <div className="text-2xl font-bold">
                {
                  contacts.filter((contact) => {
                    const contactDate = new Date(contact.createdAt)
                    const today = new Date()
                    return contactDate.toDateString() === today.toDateString()
                  }).length
                }
              </div>
              <p className="text-xs text-muted-foreground mt-1">Today's messages</p>
            </CardContent>
          </Card>
        </div>

        {/* Delete Confirmation Dialog */}
        <AlertDialog open={deleteDialogOpen} onOpenChange={setDeleteDialogOpen}>
          <AlertDialogContent>
            <AlertDialogHeader>
              <AlertDialogTitle>Delete Contact Message</AlertDialogTitle>
              <AlertDialogDescription>
                Are you sure you want to delete this contact message? This action cannot be undone.
              </AlertDialogDescription>
            </AlertDialogHeader>
            <div className="flex gap-3">
              <AlertDialogCancel>Cancel</AlertDialogCancel>
              <AlertDialogAction
                onClick={confirmDelete}
                disabled={deleting}
                className="bg-red-600 hover:bg-red-700"
              >
                {deleting ? "Deleting..." : "Delete"}
              </AlertDialogAction>
            </div>
          </AlertDialogContent>
        </AlertDialog>

        {/* Messages List */}
        <div className="space-y-4">
          {filteredContacts.length > 0 ? (
            filteredContacts.map((contact) => (
              <Card key={contact.id} className="overflow-hidden hover:shadow-md transition-shadow">
                <CardContent className="p-6">
                  <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
                    <div className="flex-1 space-y-3">
                      {/* Header */}
                      <div className="flex items-start gap-3">
                        <div className="p-2 rounded-full bg-blue-100 flex-shrink-0">
                          <User className="h-4 w-4 text-blue-600" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex flex-col sm:flex-row sm:items-center gap-2">
                            <h3 className="font-semibold text-lg">{contact.name}</h3>
                            <Badge variant="outline" className="text-xs w-fit">
                              New
                            </Badge>
                          </div>
                          <p className="text-sm text-muted-foreground">{contact.email}</p>
                        </div>
                      </div>

                      {/* Subject */}
                      <div className="pl-11">
                        <h4 className="font-medium text-base mb-2">{contact.subject}</h4>
                        <p className="text-muted-foreground text-sm leading-relaxed">{contact.message}</p>
                      </div>
                    </div>

                    {/* Actions */}
                    <div className="flex flex-col items-end gap-2 flex-shrink-0">
                      {/* Timestamp */}
                      <div className="flex items-center gap-2 text-xs text-muted-foreground">
                        <Clock className="h-3 w-3" />
                        <span>{formatDateTime(contact.createdAt)}</span>
                      </div>
                      {/* Delete Button */}
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => handleDeleteClick(contact.id)}
                        className="text-red-600 hover:text-red-700 hover:bg-red-50"
                      >
                        <Trash2 className="h-4 w-4 mr-2" />
                        Delete
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))
          ) : (
            <Card>
              <CardContent className="py-12 text-center">
                <MessageSquare className="h-12 w-12 mx-auto mb-4 text-muted-foreground/50" />
                <h3 className="text-lg font-medium mb-2">No messages found</h3>
                <p className="text-muted-foreground">
                  {searchQuery ? "Try adjusting your search terms" : "No contact messages have been received yet"}
                </p>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </AdminLayout>
  )
}
