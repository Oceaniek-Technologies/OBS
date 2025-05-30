"use client"
import { useEffect, useState } from "react"
import Link from "next/link"
import { AdminLayout } from "@/components/admin/layout"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Badge } from "@/components/ui/badge"
import { FileText, Search, Ship, Users, AlertTriangle, CheckCircle2, Loader2, TrendingUp } from "lucide-react"

interface DashboardStats {
  totalDocuments: number
  registeredShips: number
  shipOwners: number
  verificationsToday: number
  recentActivity: Array<{
    id: string
    type: string
    title: string
    description: string
    timestamp: string
    icon: string
    color: string
    documentNo: string
  }>
  recentSearches: string[]
}

interface SearchResult {
  id: string
  certificateNumber: string
  shipName: string
  shipOwner: string
  shipIMO: string
  status: string
  expiryDate: string
}

export default function AdminDashboard() {
  const [stats, setStats] = useState<DashboardStats | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState("")
  const [searchQuery, setSearchQuery] = useState("")
  const [searchResults, setSearchResults] = useState<SearchResult[]>([])
  const [searching, setSearching] = useState(false)

  useEffect(() => {
    fetchDashboardStats()
  }, [])

  const fetchDashboardStats = async () => {
    try {
      const response = await fetch("/api/dashboard/stats")
      const data = await response.json()

      if (data.success) {
        setStats(data.data)
      } else {
        setError(data.message || "Failed to load dashboard data")
      }
    } catch (error) {
      setError("Network error. Please check your Payload CMS connection.")
    } finally {
      setLoading(false)
    }
  }

  const handleSearch = async (query: string) => {
    if (!query.trim()) {
      setSearchResults([])
      return
    }

    setSearching(true)
    try {
      const response = await fetch(`/api/documents/search?q=${encodeURIComponent(query)}`)
      const data = await response.json()

      if (data.success) {
        setSearchResults(data.data)
      }
    } catch (error) {
      console.error("Search failed:", error)
    } finally {
      setSearching(false)
    }
  }

  const formatTimeAgo = (timestamp: string) => {
    const now = new Date()
    const time = new Date(timestamp)
    const diffInHours = Math.floor((now.getTime() - time.getTime()) / (1000 * 60 * 60))

    if (diffInHours < 1) return "Just now"
    if (diffInHours < 24) return `${diffInHours} hours ago`
    const diffInDays = Math.floor(diffInHours / 24)
    return `${diffInDays} days ago`
  }

  const getActivityIcon = (iconName: string) => {
    switch (iconName) {
      case "CheckCircle2":
        return CheckCircle2
      case "Search":
        return Search
      case "AlertTriangle":
        return AlertTriangle
      default:
        return CheckCircle2
    }
  }

  const getActivityColor = (color: string) => {
    switch (color) {
      case "green":
        return "text-green-500"
      case "blue":
        return "text-blue-500"
      case "amber":
        return "text-amber-500"
      default:
        return "text-gray-500"
    }
  }

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "Active":
        return (
          <Badge variant="default" className="bg-green-100 text-green-800">
            Active
          </Badge>
        )
      case "Expiring Soon":
        return (
          <Badge variant="destructive" className="bg-amber-100 text-amber-800">
            Expiring Soon
          </Badge>
        )
      case "Expired":
        return <Badge variant="destructive">Expired</Badge>
      default:
        return <Badge variant="secondary">{status}</Badge>
    }
  }

  if (loading) {
    return (
      <AdminLayout>
        <div className="flex items-center justify-center min-h-[400px]">
          <Loader2 className="h-8 w-8 animate-spin" />
          <span className="ml-2">Loading dashboard data from Payload CMS...</span>
        </div>
      </AdminLayout>
    )
  }

  if (error) {
    return (
      <AdminLayout>
        <Alert variant="destructive">
          <AlertTriangle className="h-4 w-4" />
          <AlertDescription>
            {error}
            <br />
            <span className="text-sm">Make sure your Payload CMS is running and accessible.</span>
          </AlertDescription>
        </Alert>
        <div className="mt-4">
          <Button onClick={fetchDashboardStats} variant="outline">
            Retry Connection
          </Button>
        </div>
      </AdminLayout>
    )
  }

  return (
    <AdminLayout>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-3xl font-bold">Dashboard</h1>
          <p className="text-muted-foreground">Real-time data from Payload CMS</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" asChild>
            <Link href="/admin/documents/add">Add Document</Link>
          </Button>
          <Button asChild>
            <Link href="/admin/documents/manage">Manage Documents</Link>
          </Button>
        </div>
      </div>

      {stats && (
        <>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
            <Card>
              <CardContent className="p-6 flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                  <FileText className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Total Documents</p>
                  <p className="text-2xl font-bold">{stats.totalDocuments.toLocaleString()}</p>
                  <p className="text-xs text-muted-foreground">From Payload CMS</p>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6 flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                  <Ship className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Registered Ships</p>
                  <p className="text-2xl font-bold">{stats.registeredShips.toLocaleString()}</p>
                  <p className="text-xs text-muted-foreground">Unique IMO numbers</p>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6 flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                  <Users className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Ship Owners</p>
                  <p className="text-2xl font-bold">{stats.shipOwners.toLocaleString()}</p>
                  <p className="text-xs text-muted-foreground">Unique owners</p>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6 flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                  <TrendingUp className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">New Today</p>
                  <p className="text-2xl font-bold">{stats.verificationsToday}</p>
                  <p className="text-xs text-muted-foreground">Documents added</p>
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <Card className="lg:col-span-2">
              <CardHeader>
                <CardTitle>Recent Activity</CardTitle>
                <CardDescription>Latest document activities from your database</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {stats.recentActivity.length > 0 ? (
                    stats.recentActivity.map((activity) => {
                      const IconComponent = getActivityIcon(activity.icon)
                      return (
                        <div
                          key={activity.id}
                          className="flex items-center gap-4 p-3 rounded-lg bg-muted hover:bg-muted/80 transition-colors"
                        >
                          <IconComponent className={`w-5 h-5 ${getActivityColor(activity.color)}`} />
                          <div className="flex-1">
                            <p className="font-medium">{activity.title}</p>
                            <p className="text-sm text-muted-foreground">{activity.description}</p>
                            <p className="text-xs text-muted-foreground">Doc: {activity.documentNo}</p>
                          </div>
                          <div className="text-right">
                            <p className="text-sm text-muted-foreground">{formatTimeAgo(activity.timestamp)}</p>
                            <Button variant="ghost" size="sm" asChild className="h-6 px-2 text-xs">
                              <Link href={`/admin/documents/manage/view/${activity.id}`}>View</Link>
                            </Button>
                          </div>
                        </div>
                      )
                    })
                  ) : (
                    <div className="text-center py-8 text-muted-foreground">
                      <FileText className="w-12 h-12 mx-auto mb-4 opacity-50" />
                      <p>No recent activity found</p>
                      <p className="text-sm">Add some documents to see activity here</p>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Quick Search</CardTitle>
                <CardDescription>Find documents by certificate number, ship name, or owner</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input
                    placeholder="Search certificates..."
                    className="pl-10"
                    value={searchQuery}
                    onChange={(e) => {
                      setSearchQuery(e.target.value)
                      handleSearch(e.target.value)
                    }}
                  />
                  {searching && (
                    <Loader2 className="absolute right-3 top-1/2 transform -translate-y-1/2 h-4 w-4 animate-spin" />
                  )}
                </div>

                {searchResults.length > 0 && (
                  <div className="space-y-2">
                    <p className="text-sm font-medium">Search Results</p>
                    <div className="space-y-2 max-h-60 overflow-y-auto">
                      {searchResults.map((result) => (
                        <Link
                          key={result.id}
                          href={`/admin/documents/manage/view/${result.id}`}
                          className="block p-3 rounded bg-muted/50 hover:bg-muted cursor-pointer transition-colors"
                        >
                          <div className="flex items-center justify-between">
                            <div>
                              <p className="text-sm font-medium text-primary">{result.certificateNumber}</p>
                              <p className="text-xs text-muted-foreground">
                                {result.shipName} - {result.shipOwner}
                              </p>
                              <p className="text-xs text-muted-foreground">IMO: {result.shipIMO}</p>
                            </div>
                            {getStatusBadge(result.status)}
                          </div>
                        </Link>
                      ))}
                    </div>
                  </div>
                )}

                {stats.recentSearches.length > 0 && (
                  <div className="space-y-2">
                    <p className="text-sm font-medium">Recent Documents</p>
                    <ul className="space-y-1">
                      {stats.recentSearches.map((search, index) => (
                        <li
                          key={index}
                          className="text-sm text-primary hover:underline cursor-pointer"
                          onClick={() => {
                            setSearchQuery(search)
                            handleSearch(search)
                          }}
                        >
                          {search}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                <div className="pt-4">
                  <Button variant="outline" className="w-full" asChild>
                    <Link href="/admin/documents/manage">Advanced Search</Link>
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </>
      )}
    </AdminLayout>
  )
}
