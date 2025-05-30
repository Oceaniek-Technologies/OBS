import { type NextRequest, NextResponse } from "next/server"

const PAYLOAD_API_URL = process.env.PAYLOAD_API_URL || "http://localhost:3000/api"

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const query = searchParams.get("q")
    const limit = searchParams.get("limit") || "10"

    let apiUrl = `${PAYLOAD_API_URL}/add-documents?limit=${limit}`

    if (query && query.length > 0) {
      // Search across multiple fields in Payload CMS
      apiUrl += `&where[or][0][documentNo][contains]=${encodeURIComponent(query)}`
      apiUrl += `&where[or][1][shipName][contains]=${encodeURIComponent(query)}`
      apiUrl += `&where[or][2][shipOwner][contains]=${encodeURIComponent(query)}`
    }

    console.log("Fetching from:", apiUrl)

    const response = await fetch(apiUrl, {
      headers: {
        "Content-Type": "application/json",
      },
    })

    if (!response.ok) {
      throw new Error(`Payload API responded with status: ${response.status}`)
    }

    const data = await response.json()
    console.log("Payload response:", data)

    // Payload CMS returns data in 'docs' array
    const documents = (data.docs || []).map((doc: any) => ({
      id: doc.id,
      documentNo: doc.documentNo,
      shipName: doc.shipName,
      shipOwner: doc.shipOwner,
      shipIMO: doc.shipIMO,
      securityEndDate: doc.securityEndDate,
      createdAt: doc.createdAt,
      updatedAt: doc.updatedAt,
    }))

    return NextResponse.json({
      success: true,
      documents,
      total: data.totalDocs || 0,
    })
  } catch (error) {
    console.error("Search API error:", error)
    return NextResponse.json(
      {
        success: false,
        message: "Failed to search documents",
        error: error instanceof Error ? error.message : "Unknown error",
        documents: [],
      },
      { status: 500 },
    )
  }
}
