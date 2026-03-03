"use client"

import type React from "react"

import { useState } from "react"
import Link from "next/link"
import Image from "next/image"
import { useRouter, usePathname } from "next/navigation"
import { Button } from "@/components/ui/button"
import { logoutUser } from "@/services/payload-api"
import AuthWrapper from "@/components/admin/auth-wrapper"
import { LayoutDashboard, LogOut, Menu, X, Plus, Search, MessageSquare } from "lucide-react"
import { cn } from "@/lib/utils"

interface AdminLayoutProps {
  children: React.ReactNode
}

export default function AdminLayout({ children }: AdminLayoutProps) {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const router = useRouter()
  const pathname = usePathname()

  const handleLogout = async () => {
    try {
      // Get token and send logout request to backend
      const token = typeof window !== "undefined" ? localStorage.getItem("payload_auth_token") : null
      if (token) {
        await fetch("/api/auth/logout", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ token }),
        })
      }
    } catch (error) {
      console.error("[v0] Logout error:", error)
    } finally {
      // Clear local storage and redirect
      logoutUser()
      router.push("/admin/login")
    }
  }

  const navigation = [
    {
      name: "Dashboard",
      href: "/admin/dashboard",
      icon: LayoutDashboard,
    },
    {
      name: "Manage Documents",
      href: "/admin/documents/manage",
      icon: Search,
    },
    {
      name: "Add Document",
      href: "/admin/documents/add",
      icon: Plus,
    },
    {
      name: "Contact Messages",
      href: "/admin/contacts",
      icon: MessageSquare,
    },
  ]

  return (
    <AuthWrapper>
      <div className="flex h-screen ">
        {/* Mobile sidebar overlay */}
        {sidebarOpen && (
          <div className="fixed inset-0 z-40 bg-black bg-opacity-50 lg:hidden" onClick={() => setSidebarOpen(false)} />
        )}

        {/* Mobile sidebar toggle */}
        <div className="lg:hidden fixed top-4 left-4 z-50">
          <Button
            variant="outline"
            size="icon"
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="bg-white shadow-md"
          >
            {sidebarOpen ? <X size={20} /> : <Menu size={20} />}
          </Button>
        </div>

        {/* Sidebar */}
        <div
          className={cn(
            "fixed inset-y-0 left-0 z-40 w-64 transform transition-transform duration-200 ease-in-out lg:translate-x-0 lg:static lg:inset-0",
            sidebarOpen ? "translate-x-0" : "-translate-x-full",
          )}
        >
          <div className="h-full bg-primary text-white shadow-xl border-r border-slate-200">
            {/* Header with Logo */}
            <div className="flex items-center justify-center h-20 border-b border-slate-200  px-4">
              <div className="flex items-center gap-3">
              <a href="/">
                  <Image src="/images/OBS.png" alt="OBS Logo" width={120} height={40} priority />
                
                </a>
              </div>
            </div>

            {/* Navigation */}
            <nav className="mt-6 px-3 ">
              <div className="space-y-1">
                {navigation.map((item) => {
                  const isActive = pathname === item.href
                  return (
                    <Link
                      key={item.name}
                      href={item.href}
                      className={cn(
                        "flex items-center px-3 py-3 text-sm font-medium rounded-lg transition-colors",
                        isActive
                          ? "bg-blue-50 text-blue-700 border border-blue-200"
                          : "text-white hover:bg-slate-100 hover:text-slate-900",
                      )}
                      onClick={() => setSidebarOpen(false)}
                    >
                      <item.icon className={cn("mr-3 h-5 w-5", isActive ? "text-blue-600" : "text-slate-400")} />
                      {item.name}
                    </Link>
                  )
                })}
              </div>
            </nav>

            {/* Logout Button */}
            <div className="absolute bottom-6 left-3 right-3">
              <Button
                variant="outline"
                className="w-full justify-start text-slate-700 hover:bg-red-50 hover:text-red-700 hover:border-red-200"
                onClick={handleLogout}
              >
                <LogOut className="mr-3 h-5 w-5" />
                Logout
              </Button>
            </div>
          </div>
        </div>

        {/* Main content */}
        <div className="flex-1 overflow-auto">
          <main className="p-4 lg:p-8 pt-16 lg:pt-8">{children}</main>
        </div>
      </div>
    </AuthWrapper>
  )
}
