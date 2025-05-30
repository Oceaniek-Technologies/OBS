import { BASE_API_URL } from "@/components/content"
import { NextResponse } from "next/server"


export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url)
    const page = searchParams.get("page") || "1"
    const limit = searchParams.get("limit") || "10"
    const search = searchParams.get("search") || ""

    let url = `${BASE_API_URL}/add-documents?page=${page}&limit=${limit}&sort=-createdAt`

    // Add search functionality
    if (search) {
      url += `&where[or][0][documentNo][contains]=${encodeURIComponent(search)}&where[or][1][shipName][contains]=${encodeURIComponent(search)}&where[or][2][shipOwner][contains]=${encodeURIComponent(search)}`
    }

    const response = await fetch(url, {
      headers: {
        "Content-Type": "application/json",
      },
    })

    if (!response.ok) {
      throw new Error("Failed to fetch documents from Payload")
    }

    const data = await response.json()

    // Format the response to match your frontend expectations
    const formattedDocs = data.docs.map((doc: any) => ({
      id: doc.id,
      documentNo: doc.documentNo,
      shipName: doc.shipName,
      shipOwner: doc.shipOwner,
      shipIMO: doc.shipIMO,
      shipGRT: doc.shipGRT,
      grossTonnage: doc.grossTonnage,
      callSign: doc.callSign,
      portRegistry: doc.portRegistry,
      securityStartDate: doc.securityStartDate,
      securityEndDate: doc.securityEndDate,
      insurerAddress: doc.insurerAddress,
      dateNREntry: doc.dateNREntry,
      additionalDocs: doc.additionalDocs || [],
      status: getDocumentStatus(doc.securityEndDate),
      createdAt: doc.createdAt,
      updatedAt: doc.updatedAt,
    }))

    return NextResponse.json({
      success: true,
      data: formattedDocs,
      pagination: {
        page: data.page,
        limit: data.limit,
        totalPages: data.totalPages,
        totalDocs: data.totalDocs,
        hasNextPage: data.hasNextPage,
        hasPrevPage: data.hasPrevPage,
      },
    })
  } catch (error) {
    console.error("Documents fetch error:", error)
    return NextResponse.json(
      {
        success: false,
        message: "Failed to fetch documents",
        error: error instanceof Error ? error.message : "Unknown error",
      },
      { status: 500 },
    )
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json()

    const response = await fetch(`${BASE_API_URL}/add-documents`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(body),
    })

    if (!response.ok) {
      throw new Error("Failed to create document in Payload")
    }

    const data = await response.json()

    return NextResponse.json({
      success: true,
      data: data,
      message: "Document created successfully",
    })
  } catch (error) {
    console.error("Document creation error:", error)
    return NextResponse.json(
      {
        success: false,
        message: "Failed to create document",
        error: error instanceof Error ? error.message : "Unknown error",
      },
      { status: 500 },
    )
  }
}

function getDocumentStatus(securityEndDate: string): string {
  const endDate = new Date(securityEndDate)
  const now = new Date()
  const thirtyDaysFromNow = new Date(now.getTime() + 30 * 24 * 60 * 60 * 1000)

  if (endDate < now) {
    return "Expired"
  } else if (endDate < thirtyDaysFromNow) {
    return "Expiring Soon"
  } else {
    return "Active"
  }
}
