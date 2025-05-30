import { BASE_API_URL } from "@/components/content"
import { NextResponse } from "next/server"

// You'll need to configure this based on your Payload setup

export async function GET() {
  try {
    // Fetch documents from Payload CMS
    const documentsResponse = await fetch(`${BASE_API_URL}/add-documents`, {
      headers: {
        "Content-Type": "application/json",
      },
    })

    if (!documentsResponse.ok) {
      throw new Error("Failed to fetch documents from Payload")
    }

    const documentsData = await documentsResponse.json()
    const documents = documentsData.docs || []

    // Calculate statistics from real data
    const totalDocuments = documents.length

    // Get unique ship owners
    const uniqueShipOwners = new Set(documents.map((doc: any) => doc.shipOwner)).size

    // Get unique ships (by IMO number)
    const uniqueShips = new Set(documents.map((doc: any) => doc.shipIMO)).size

    // Calculate verifications today (documents created today)
    const today = new Date().toISOString().split("T")[0]
    const verificationsToday = documents.filter((doc: any) => {
      const docDate = new Date(doc.createdAt).toISOString().split("T")[0]
      return docDate === today
    }).length

    // Generate recent activity from actual documents
    const recentActivity = documents
      .sort((a: any, b: any) => new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime())
      .slice(0, 4)
      .map((doc: any, index: number) => {
        const isNew = new Date(doc.createdAt).getTime() > Date.now() - 24 * 60 * 60 * 1000
        const isExpiringSoon = new Date(doc.securityEndDate).getTime() < Date.now() + 30 * 24 * 60 * 60 * 1000

        let activityType, title, icon, color

        if (isNew) {
          activityType = "certificate_issued"
          title = "New certificate issued"
          icon = "CheckCircle2"
          color = "green"
        } else if (isExpiringSoon) {
          activityType = "certificate_expiring"
          title = "Certificate expiring soon"
          icon = "AlertTriangle"
          color = "amber"
        } else {
          activityType = index % 2 === 0 ? "certificate_verified" : "document_updated"
          title = index % 2 === 0 ? "Certificate verified" : "Document updated"
          icon = index % 2 === 0 ? "Search" : "CheckCircle2"
          color = index % 2 === 0 ? "blue" : "green"
        }

        return {
          id: doc.id,
          type: activityType,
          title,
          description: `${doc.shipName} - ${doc.shipOwner}`,
          timestamp: doc.updatedAt,
          icon,
          color,
          documentNo: doc.documentNo,
        }
      })

    // Get recent document numbers for search suggestions
    const recentSearches = documents
      .sort((a: any, b: any) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
      .slice(0, 5)
      .map((doc: any) => doc.documentNo)

    const stats = {
      totalDocuments,
      registeredShips: uniqueShips,
      shipOwners: uniqueShipOwners,
      verificationsToday,
      recentActivity,
      recentSearches,
    }

    return NextResponse.json({
      success: true,
      data: stats,
    })
  } catch (error) {
    console.error("Dashboard stats error:", error)
    return NextResponse.json(
      {
        success: false,
        message: "Failed to fetch dashboard statistics",
        error: error instanceof Error ? error.message : "Unknown error",
      },
      { status: 500 },
    )
  }
}
