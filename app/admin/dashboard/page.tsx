"use client"

import { useEffect, useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { fetchDocuments, fetchContactMessages } from "@/services/payload-api"
import AdminLayout from "@/components/admin/layout"
import { Skeleton } from "@/components/ui/skeleton"
import { Badge } from "@/components/ui/badge"
import {
  BarChart3,
  Calendar,
  Ship,
  TrendingUp,
  AlertTriangle,
  CheckCircle,
  Mail,
  MessageSquare,
  Clock,
  User,
} from "lucide-react"

type Document = {
  documentNo: string
  shipName: string
  shipOwner: string
  securityEndDate: string
  [key: string]: any
}

type ContactMessage = {
  id: string
  name: string
  email: string
  subject: string
  message: string
  createdAt: string
  [key: string]: any
}

export default function DashboardPage() {
  const [stats, setStats] = useState<{
    totalDocuments: number
    recentDocuments: Document[]
    expiringDocuments: number
    activeDocuments: number
  }>({
    totalDocuments: 0,
    recentDocuments: [],
    expiringDocuments: 0,
    activeDocuments: 0,
  })
  const [contactMessages, setContactMessages] = useState<ContactMessage[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const loadDashboardData = async () => {
      try {
        console.log("[v0] Loading dashboard data...")
        const [documents, contacts] = await Promise.all([fetchDocuments(), fetchContactMessages()])

        console.log("[v0] Documents loaded:", documents.length)
        console.log("[v0] Contacts loaded:", contacts.length)

        // Calculate expiring documents (within 30 days)
        const thirtyDaysFromNow = new Date()
        thirtyDaysFromNow.setDate(thirtyDaysFromNow.getDate() + 30)

        const today = new Date()
        const expiringDocs = documents.filter((doc) => {
          const endDate = new Date(doc.securityEndDate)
          return endDate <= thirtyDaysFromNow && endDate >= today
        })

        const activeDocs = documents.filter((doc) => {
          const endDate = new Date(doc.securityEndDate)
          return endDate >= today
        })

        setStats({
          totalDocuments: documents.length,
          recentDocuments: documents.slice(0, 5),
          expiringDocuments: expiringDocs.length,
          activeDocuments: activeDocs.length,
        })

        setContactMessages(contacts.slice(0, 4)) // Show latest 4 messages
        console.log("[v0] Dashboard state updated")
      } catch (error) {
        console.error("[v0] Error loading dashboard data:", error)
        // Set mock data on error
        setStats({
          totalDocuments: 0,
          recentDocuments: [],
          expiringDocuments: 0,
          activeDocuments: 0,
        })
      } finally {
        setLoading(false)
      }
    }

    loadDashboardData()
  }, [])

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
    })
  }

  const formatDateTime = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    })
  }

  if (loading) {
    return (
      <AdminLayout>
        <div className="space-y-6">
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {[...Array(4)].map((_, i) => (
              <Skeleton key={i} className="h-32" />
            ))}
          </div>
          <div className="grid gap-6 md:grid-cols-2">
            <Skeleton className="h-96" />
            <Skeleton className="h-96" />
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
            <h1 className="text-2xl sm:text-3xl font-bold">Dashboard</h1>
            <p className="text-muted-foreground mt-1">Overview of your maritime classification system</p>
          </div>
          <div className="text-sm text-muted-foreground">Last updated: {new Date().toLocaleDateString()}</div>
        </div>

        {/* Stats Cards */}
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          <Card className="overflow-hidden">
            <CardHeader className="flex flex-row items-center justify-between pb-2 bg-gradient-to-r from-blue-50 to-blue-100">
              <CardTitle className="text-sm font-medium">Total Documents</CardTitle>
              <div className="p-2 rounded-lg bg-blue-100">
                <BarChart3 className="h-4 w-4 text-blue-600" />
              </div>
            </CardHeader>
            <CardContent className="pt-4">
              <div className="text-2xl font-bold">{stats.totalDocuments}</div>
              <div className="flex items-center gap-1 text-xs text-muted-foreground mt-1">
                <TrendingUp className="h-3 w-3" />
                <span>All registered ships</span>
              </div>
            </CardContent>
          </Card>

          <Card className="overflow-hidden">
            <CardHeader className="flex flex-row items-center justify-between pb-2 bg-gradient-to-r from-green-50 to-green-100">
              <CardTitle className="text-sm font-medium">Active Documents</CardTitle>
              <div className="p-2 rounded-lg bg-green-100">
                <CheckCircle className="h-4 w-4 text-green-600" />
              </div>
            </CardHeader>
            <CardContent className="pt-4">
              <div className="text-2xl font-bold">{stats.activeDocuments}</div>
              <div className="flex items-center gap-1 text-xs text-muted-foreground mt-1">
                <CheckCircle className="h-3 w-3" />
                <span>Currently valid</span>
              </div>
            </CardContent>
          </Card>

          <Card className="overflow-hidden">
            <CardHeader className="flex flex-row items-center justify-between pb-2 bg-gradient-to-r from-orange-50 to-orange-100">
              <CardTitle className="text-sm font-medium">Expiring Soon</CardTitle>
              <div className="p-2 rounded-lg bg-orange-100">
                <AlertTriangle className="h-4 w-4 text-orange-600" />
              </div>
            </CardHeader>
            <CardContent className="pt-4">
              <div className="text-2xl font-bold">{stats.expiringDocuments}</div>
              <div className="flex items-center gap-1 text-xs text-muted-foreground mt-1">
                <Calendar className="h-3 w-3" />
                <span>Within 30 days</span>
              </div>
            </CardContent>
          </Card>

          <Card className="overflow-hidden">
            <CardHeader className="flex flex-row items-center justify-between pb-2 bg-gradient-to-r from-purple-50 to-purple-100">
              <CardTitle className="text-sm font-medium">Contact Messages</CardTitle>
              <div className="p-2 rounded-lg bg-purple-100">
                <MessageSquare className="h-4 w-4 text-purple-600" />
              </div>
            </CardHeader>
            <CardContent className="pt-4">
              <div className="text-2xl font-bold">{contactMessages.length}</div>
              <div className="flex items-center gap-1 text-xs text-muted-foreground mt-1">
                <Mail className="h-3 w-3" />
                <span>Recent inquiries</span>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Content Grid */}
        <div className="grid gap-6 lg:grid-cols-2">
          {/* Recent Documents */}
          <Card className="overflow-hidden lg:col-span-1">
            <CardHeader className="bg-gradient-to-r from-slate-50 to-slate-100">
              <CardTitle className="flex items-center gap-2">
                <div className="p-2 rounded-lg bg-slate-100">
                  <Ship className="h-5 w-5 text-slate-600" />
                </div>
                Recent Documents
              </CardTitle>
            </CardHeader>
            <CardContent className="p-0">
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead className="bg-slate-50">
                    <tr>
                      <th className="text-left py-3 px-4 font-medium text-muted-foreground">Document No</th>
                      <th className="text-left py-3 px-4 font-medium text-muted-foreground">Ship Name</th>
                      <th className="text-left py-3 px-4 font-medium text-muted-foreground">Expires</th>
                    </tr>
                  </thead>
                  <tbody>
                    {stats.recentDocuments.length > 0 ? (
                      stats.recentDocuments.map((doc: any, index: number) => (
                        <tr key={index} className="border-b hover:bg-slate-50 transition-colors">
                          <td className="py-3 px-4 font-mono text-xs">{doc.documentNo}</td>
                          <td className="py-3 px-4 font-medium text-sm">{doc.shipName}</td>
                          <td className="py-3 px-4 text-muted-foreground text-xs">{formatDate(doc.securityEndDate)}</td>
                        </tr>
                      ))
                    ) : (
                      <tr>
                        <td colSpan={3} className="py-8 px-4 text-center text-muted-foreground">
                          No documents found
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>

          {/* Recent Contact Messages */}
          <Card className="overflow-hidden lg:col-span-1">
            <CardHeader className="bg-gradient-to-r from-purple-50 to-purple-100">
              <CardTitle className="flex items-center gap-2">
                <div className="p-2 rounded-lg bg-purple-100">
                  <MessageSquare className="h-5 w-5 text-purple-600" />
                </div>
                Recent Messages
              </CardTitle>
            </CardHeader>
            <CardContent className="p-0">
              <div className="divide-y">
                {contactMessages.length > 0 ? (
                  contactMessages.map((message, index) => (
                    <div key={index} className="p-4 hover:bg-slate-50 transition-colors border-b last:border-b-0">
                      <div className="flex items-start justify-between gap-2">
                        <div className="flex-1 min-w-0">
                          <h4 className="font-medium text-sm">{message.name}</h4>
                          <p className="text-xs text-muted-foreground truncate">{message.email}</p>
                          <p className="text-sm font-medium text-slate-700 mt-1">{message.subject}</p>
                          <p className="text-xs text-muted-foreground mt-1 line-clamp-2">{message.message}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-1 text-xs text-muted-foreground mt-2">
                        <Clock className="h-3 w-3" />
                        <span>{formatDateTime(message.createdAt)}</span>
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="py-8 px-4 text-center text-muted-foreground">
                    <MessageSquare className="h-8 w-8 mx-auto mb-2 text-slate-300" />
                    <p>No contact messages</p>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </AdminLayout>
  )
}
