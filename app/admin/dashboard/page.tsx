"use client"
import Link from "next/link"
import { AdminLayout } from "@/components/admin/layout"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { FileText, Search, Ship, Users, AlertTriangle, CheckCircle2 } from "lucide-react"

export default function AdminDashboard() {
  return (
    <AdminLayout>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-3xl font-bold">Dashboard</h1>
        <div className="flex gap-2">
          <Button variant="outline" asChild>
            <Link href="/admin/documents/add">Add Document</Link>
          </Button>
          <Button asChild>
            <Link href="/admin/documents/manage">Manage Documents</Link>
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <Card>
          <CardContent className="p-6 flex items-center gap-4">
            <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
              <FileText className="w-6 h-6 text-primary" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Total Documents</p>
              <p className="text-2xl font-bold">1,248</p>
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
              <p className="text-2xl font-bold">856</p>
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
              <p className="text-2xl font-bold">342</p>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6 flex items-center gap-4">
            <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
              <Search className="w-6 h-6 text-primary" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Verifications Today</p>
              <p className="text-2xl font-bold">48</p>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Recent Activity</CardTitle>
            <CardDescription>Latest document activities and verifications</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-center gap-4 p-3 rounded-lg bg-muted">
                <CheckCircle2 className="w-5 h-5 text-green-500" />
                <div className="flex-1">
                  <p className="font-medium">New certificate issued</p>
                  <p className="text-sm text-muted-foreground">ALBA - CRYSTAL GAS INC.</p>
                </div>
                <p className="text-sm text-muted-foreground">2 hours ago</p>
              </div>

              <div className="flex items-center gap-4 p-3 rounded-lg bg-muted">
                <Search className="w-5 h-5 text-blue-500" />
                <div className="flex-1">
                  <p className="font-medium">Certificate verified</p>
                  <p className="text-sm text-muted-foreground">WINDWARD SPIRIT - RAMONA SHIPPING LINES INC.</p>
                </div>
                <p className="text-sm text-muted-foreground">4 hours ago</p>
              </div>

              <div className="flex items-center gap-4 p-3 rounded-lg bg-muted">
                <AlertTriangle className="w-5 h-5 text-amber-500" />
                <div className="flex-1">
                  <p className="font-medium">Certificate expiring soon</p>
                  <p className="text-sm text-muted-foreground">GLOBAL MAHARANI - CELESTIAL TIDE SHIPPING INC.</p>
                </div>
                <p className="text-sm text-muted-foreground">1 day ago</p>
              </div>

              <div className="flex items-center gap-4 p-3 rounded-lg bg-muted">
                <CheckCircle2 className="w-5 h-5 text-green-500" />
                <div className="flex-1">
                  <p className="font-medium">Document updated</p>
                  <p className="text-sm text-muted-foreground">SILVER BAINE - EVEREST SHIPPING LINES INC.</p>
                </div>
                <p className="text-sm text-muted-foreground">2 days ago</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Quick Search</CardTitle>
            <CardDescription>Find documents by certificate number</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input placeholder="Search certificates..." className="pl-10" />
            </div>

            <div className="space-y-2">
              <p className="text-sm font-medium">Recent Searches</p>
              <ul className="space-y-1">
                <li className="text-sm text-primary hover:underline cursor-pointer">35125002AFS</li>
                <li className="text-sm text-primary hover:underline cursor-pointer">1402724AFS</li>
                <li className="text-sm text-primary hover:underline cursor-pointer">2501242000AFS</li>
              </ul>
            </div>

            <div className="pt-4">
              <Button variant="outline" className="w-full">
                Advanced Search
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </AdminLayout>
  )
}
