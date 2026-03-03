"use client"

import type React from "react"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { isAuthenticated } from "@/services/payload-api"
import { Skeleton } from "@/components/ui/skeleton"

interface AuthWrapperProps {
  children: React.ReactNode
}

export default function AuthWrapper({ children }: AuthWrapperProps) {
  const [loading, setLoading] = useState(true)
  const router = useRouter()

  useEffect(() => {
    const checkAuth = () => {
      // Add a small delay to ensure localStorage is available
      setTimeout(() => {
        if (!isAuthenticated()) {
          router.push("/admin/login")
        } else {
          setLoading(false)
        }
      }, 100)
    }

    checkAuth()
  }, [router])

  if (loading) {
    return (
      <div className="p-8 space-y-4">
        <Skeleton className="h-12 w-full" />
        <Skeleton className="h-64 w-full" />
        <Skeleton className="h-32 w-full" />
      </div>
    )
  }

  return <>{children}</>
}
