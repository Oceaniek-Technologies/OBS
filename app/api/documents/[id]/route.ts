import { BASE_API_URL } from "@/components/content"
import { NextResponse } from "next/server"


export async function GET(request: Request, { params }: { params: { id: string } }) {
  try {
    const response = await fetch(`${BASE_API_URL}/add-documents/${params.id}`, {
      headers: {
        "Content-Type": "application/json",
      },
    })

    if (!response.ok) {
      throw new Error("Failed to fetch document from Payload")
    }

    const data = await response.json()

    // Format the response
    const formattedDoc = {
      id: data.id,
      documentNo: data.documentNo,
      shipName: data.shipName,
      shipOwner: data.shipOwner,
      shipIMO: data.shipIMO,
      shipGRT: data.shipGRT,
      grossTonnage: data.grossTonnage,
      callSign: data.callSign,
      portRegistry: data.portRegistry,
      securityStartDate: data.securityStartDate,
      securityEndDate: data.securityEndDate,
      insurerAddress: data.insurerAddress,
      dateNREntry: data.dateNREntry,
      additionalDocs: data.additionalDocs || [],
      status: getDocumentStatus(data.securityEndDate),
      createdAt: data.createdAt,
      updatedAt: data.updatedAt,
    }

    return NextResponse.json({
      success: true,
      data: formattedDoc,
    })
  } catch (error) {
    console.error("Document fetch error:", error)
    return NextResponse.json(
      {
        success: false,
        message: "Failed to fetch document",
        error: error instanceof Error ? error.message : "Unknown error",
      },
      { status: 500 },
    )
  }
}

export async function PUT(request: Request, { params }: { params: { id: string } }) {
  try {
    const body = await request.json()

    const response = await fetch(`${BASE_API_URL}/add-documents/${params.id}`, {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(body),
    })

    if (!response.ok) {
      throw new Error("Failed to update document in Payload")
    }

    const data = await response.json()

    return NextResponse.json({
      success: true,
      data: data,
      message: "Document updated successfully",
    })
  } catch (error) {
    console.error("Document update error:", error)
    return NextResponse.json(
      {
        success: false,
        message: "Failed to update document",
        error: error instanceof Error ? error.message : "Unknown error",
      },
      { status: 500 },
    )
  }
}

export async function DELETE(request: Request, { params }: { params: { id: string } }) {
  try {
    const response = await fetch(`${BASE_API_URL}/add-documents/${params.id}`, {
      method: "DELETE",
      headers: {
        "Content-Type": "application/json",
      },
    })

    if (!response.ok) {
      throw new Error("Failed to delete document from Payload")
    }

    return NextResponse.json({
      success: true,
      message: "Document deleted successfully",
    })
  } catch (error) {
    console.error("Document deletion error:", error)
    return NextResponse.json(
      {
        success: false,
        message: "Failed to delete document",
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
