import { NextResponse } from "next/server"

// Get backend URL from environment variables
// Try NEXT_PUBLIC_API_URL first, then fall back to hardcoded URL
const getBackendUrl = (): string => {
  const envUrl = process.env.NEXT_PUBLIC_API_URL || process.env.NEXT_API_URL
  if (envUrl) {
    return envUrl.replace(/\/$/, "") // Remove trailing slash if present
  }
  // Fallback to known PayloadCMS backend URL
  return "https://oceaniek.onrender.com"
}

export async function POST(request: Request) {
  try {
    const { email, password } = await request.json()

    console.log("[v0] Login attempt for:", email)

    if (!email || !password) {
      return NextResponse.json({ error: "Email and password are required" }, { status: 400 })
    }

    // Get backend URL
    const BACKEND_URL = getBackendUrl()
    const backendUrl = `${BACKEND_URL}/api/users/login`
    
    console.log("[v0] Forwarding to backend:", backendUrl)

    // Fetch with timeout to prevent hanging
    const controller = new AbortController()
    const timeoutId = setTimeout(() => controller.abort(), 10000) // 10 second timeout

    const response = await fetch(backendUrl, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ email, password }),
      signal: controller.signal,
    })

    clearTimeout(timeoutId)

    const data = await response.json()

    if (!response.ok) {
      console.log("[v0] Backend authentication failed:", response.status, data)
      return NextResponse.json(
        { error: data.message || "Invalid email or password" },
        { status: response.status }
      )
    }

    console.log("[v0] Login successful for:", email)

    // PayloadCMS returns token and user in response
    return NextResponse.json({
      token: data.token,
      user: {
        id: data.user?.id,
        email: data.user?.email,
        name: data.user?.name || email,
        role: data.user?.role || "user",
      },
    })
  } catch (error) {
    console.error("[v0] Login error:", error)
    
    if (error instanceof Error && error.name === "AbortError") {
      return NextResponse.json(
        { error: "Backend service timeout - please try again" },
        { status: 504 }
      )
    }
    
    return NextResponse.json(
      { error: "Authentication service unavailable - please try again" },
      { status: 503 }
    )
  }
}