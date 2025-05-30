import { type NextRequest, NextResponse } from "next/server"

// Mock admin credentials - in production, use proper authentication
const ADMIN_CREDENTIALS = {
  email: "admin@classnr.com",
  password: "admin123",
}

export async function POST(request: NextRequest) {
  try {
    const { email, password } = await request.json()
 
    // Simulate API delay
    await new Promise((resolve) => setTimeout(resolve, 1000))

    // Validate credentials
    if (email === ADMIN_CREDENTIALS.email && password === ADMIN_CREDENTIALS.password) {
      // In production, generate a proper JWT token
      const token = "mock-jwt-token-" + Date.now()

      const response = NextResponse.json({
        success: true,
        message: "Login successful",
        user: {
          id: 1,
          email: email,
          name: "Admin User",
          role: "admin",
        },
        token,
      })

      // Set HTTP-only cookie for authentication
      response.cookies.set("auth-token", token, {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "strict",
        maxAge: 60 * 60 * 24 * 7, // 7 days
      })

      return response
    } else {
      return NextResponse.json(
        {
          success: false,
          message: "Invalid email or password",
        },
        { status: 401 },
      )
    }
  } catch (error) {
    return NextResponse.json(
      {
        success: false,
        message: "Internal server error",
      },
      { status: 500 },
    )
  }
}
