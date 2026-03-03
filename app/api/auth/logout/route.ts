import { NextResponse } from "next/server"

// Get backend URL from environment variables
const getBackendUrl = (): string => {
  const envUrl = process.env.NEXT_PUBLIC_API_URL || process.env.NEXT_API_URL
  if (envUrl) {
    return envUrl.replace(/\/$/, "") // Remove trailing slash if present
  }
  return "https://oceaniek.onrender.com"
}

export async function POST(request: Request) {
  try {
    const { token } = await request.json()

    // Notify PayloadCMS backend of logout if needed
    if (token) {
      try {
        const BACKEND_URL = getBackendUrl()
        const controller = new AbortController()
        const timeoutId = setTimeout(() => controller.abort(), 5000) // 5 second timeout

        await fetch(`${BACKEND_URL}/api/users/logout`, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          signal: controller.signal,
        })

        clearTimeout(timeoutId)
      } catch (error) {
        console.error("[v0] Backend logout error:", error)
        // Continue with frontend logout even if backend fails
      }
    }

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error("[v0] Logout error:", error)
    return NextResponse.json({ success: true }) // Always return success for logout
  }
}