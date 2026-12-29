"use client";

import type React from "react";

import { Suspense, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { findDocumentsByQuery, type Seafarer } from "@/services/payload-api";
import { Skeleton } from "@/components/ui/skeleton";
import {
  Search,
  Download,
  CheckCircle,
  AlertTriangle,
  XCircle,
  Ship,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { handleDownloadPDF, type ShipData } from "@/utils/pdf-generator";
import { Navbar } from "@/components/navbar";

function ShipPageContent() {
  const searchParams = useSearchParams();
  const documentNo = searchParams.get("documentNo");

  const [document, setDocument] = useState<Seafarer | null>(null);
  const [matches, setMatches] = useState<Seafarer[]>([]);
  const [loading, setLoading] = useState(true);
  const [downloading, setDownloading] = useState(false);
  const [error, setError] = useState("");
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    const fetchDocument = async () => {
      if (!documentNo) {
        setDocument(null);
        setMatches([]);
        setError("");
        setLoading(false);
        return;
      }

      setLoading(true);
      setError("");
      setDocument(null);
      setMatches([]);
      try {
        const docs = await findDocumentsByQuery(documentNo);
        const exactMatch = docs.find(
          (doc) => doc.documentNo.toLowerCase() === documentNo.trim().toLowerCase()
        );

        if (exactMatch) {
          setDocument(exactMatch);
        } else if (docs.length === 1) {
          setDocument(docs[0]);
        } else if (docs.length > 1) {
          setMatches(docs);
        } else {
          setError("Document not found. Please check the document number and try again.");
        }
      } catch (err) {
        console.error("[v0] Error fetching document:", err);
        setError(
          err instanceof Error ? err.message : "Document not found. Please check the document number and try again."
        );
      } finally {
        setLoading(false);
      }
    }

    fetchDocument();
  }, [documentNo]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      window.location.href = `/ship?documentNo=${encodeURIComponent(
        searchQuery.trim()
      )}`;
    }
  };

  const handleDownload = async () => {
    if (!document) return;

    setDownloading(true);
    try {
      const shipData: ShipData = {
        id: document.id,
        documentNo: document.documentNo,
        shipName: document.shipName,
        shipOwner: document.shipOwner,
        shipIMO: document.shipIMO,
        shipGRT: document.shipGRT,
        grossTonnage: document.grossTonnage,
        callSign: document.callSign,
        portRegistry: document.portRegistry,
        securityStartDate: document.securityStartDate,
        securityEndDate: document.securityEndDate,
        insurerAddress: document.insurerAddress,
        dateNREntry: document.dateNREntry,
        additionalDocs: document.additionalDocs,
      };
      await handleDownloadPDF(shipData);
    } catch (error) {
      console.error("Error downloading document:", error);
    } finally {
      setDownloading(false);
    }
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString();
  };

  const getDocumentStatus = () => {
    if (!document) return null;

    const today = new Date();
    const expiryDate = new Date(document.securityEndDate);
    const daysUntilExpiry = Math.ceil(
      (expiryDate.getTime() - today.getTime()) / (1000 * 60 * 60 * 24)
    );

    if (daysUntilExpiry < 0) {
      return {
        status: "Expired",
        color: "destructive",
        icon: XCircle,
        message: `Document expired ${Math.abs(daysUntilExpiry)} days ago`,
      };
    } else if (daysUntilExpiry <= 30) {
      return {
        status: "Expiring Soon",
        color: "secondary",
        icon: AlertTriangle,
        message: `Document expires in ${daysUntilExpiry} days`,
      };
    } else {
      return {
        status: "Active",
        color: "default",
        icon: CheckCircle,
        message: `Document valid for ${daysUntilExpiry} days`,
      };
    }
  };

  const documentStatus = getDocumentStatus();

  return (
    <div className="min-h-screen ">
      <Navbar />

      {/* Header Section */}
      <section className="bg-primary pt-32 py-16">
        <div className="container">
          <div className="max-w-4xl mx-auto">
            <div className="text-center text-white">
              <div className="flex items-center justify-center gap-2 mb-4">
                <Ship className="h-8 w-8" />
                <h1 className="text-3xl md:text-4xl font-bold">
                  Ship Certificate Details
                </h1>
              </div>
              <p className="text-white/80 mb-4">
                Complete verification details for document:{" "}
                <span className="font-semibold">{document?.documentNo || documentNo}</span>
              </p>
              <div className="flex items-center justify-center gap-2">
                {documentStatus && <documentStatus.icon className="h-5 w-5" />}
                {documentStatus && (
                  <Badge
                    variant={documentStatus.color as any}
                    className="text-sm px-3 py-1"
                  >
                    {documentStatus.status}
                  </Badge>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
      <div className="container mx-auto px-4 py-8">
        {loading ? (
          <div className="space-y-4">
            <Skeleton className="h-8 w-full" />
            <Skeleton className="h-64 w-full" />
            <Skeleton className="h-64 w-full" />
          </div>
        ) : error ? (
          <div className="text-center py-8">
            <h2 className="text-2xl font-bold text-red-600 mb-4">Error</h2>
            <p>{error}</p>
          </div>
        ) : matches.length > 1 ? (
          <div className="space-y-4">
            <h2 className="text-2xl font-bold">
              {matches.length} certificates found for "{documentNo}"
            </h2>
            <p className="text-muted-foreground">
              Select a certificate to view its verification details.
            </p>
            <div className="space-y-3">
              {matches.map((match) => (
                <a
                  key={match.id}
                  href={`/ship?documentNo=${encodeURIComponent(match.documentNo)}`}
                  className="block"
                >
                  <Card className="hover:bg-muted/40 transition-colors">
                    <CardContent className="pt-6 flex items-center justify-between gap-4">
                      <div>
                        <p className="font-medium">{match.documentNo}</p>
                        <p className="text-sm text-muted-foreground">
                          {match.shipName} · IMO {match.shipIMO}
                        </p>
                      </div>
                      <Badge variant="secondary">View</Badge>
                    </CardContent>
                  </Card>
                </a>
              ))}
            </div>
          </div>
        ) : document ? (
          <div className="space-y-6">
            {/* Document Status Banner */}
            {documentStatus && (
              <Card className="border-l-4 border-l-blue-500">
                <CardContent className="pt-6">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <documentStatus.icon className="h-6 w-6 text-blue-600" />
                      <div>
                        <Badge
                          variant={documentStatus.color as any}
                          className="mb-1"
                        >
                          {documentStatus.status}
                        </Badge>
                        <p className="text-sm text-muted-foreground">
                          {documentStatus.message}
                        </p>
                      </div>
                    </div>
                    <Button
                      onClick={handleDownload}
                      disabled={downloading}
                      className="gap-2"
                    >
                      {downloading ? (
                        <div className="animate-spin rounded-full h-4 w-4 border-2 border-white border-t-transparent" />
                      ) : (
                        <Download className="h-4 w-4" />
                      )}
                      {downloading ? "Generating..." : "Download Certificate"}
                    </Button>
                  </div>
                </CardContent>
              </Card>
            )}

            <Card>
              <CardHeader>
                <CardTitle>Ship Information</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <h3 className="text-sm font-medium text-muted-foreground">
                      Document Number
                    </h3>
                    <p className="mt-1">{document.documentNo}</p>
                  </div>
                  <div>
                    <h3 className="text-sm font-medium text-muted-foreground">
                      Ship Name
                    </h3>
                    <p className="mt-1">{document.shipName}</p>
                  </div>
                  <div>
                    <h3 className="text-sm font-medium text-muted-foreground">
                      Ship Owner
                    </h3>
                    <p className="mt-1">{document.shipOwner}</p>
                  </div>
                  <div>
                    <h3 className="text-sm font-medium text-muted-foreground">
                      Ship IMO
                    </h3>
                    <p className="mt-1">{document.shipIMO}</p>
                  </div>
                  <div>
                    <h3 className="text-sm font-medium text-muted-foreground">
                      Ship GRT
                    </h3>
                    <p className="mt-1">{document.shipGRT}</p>
                  </div>
                  <div>
                    <h3 className="text-sm font-medium text-muted-foreground">
                      Gross Tonnage
                    </h3>
                    <p className="mt-1">{document.grossTonnage}</p>
                  </div>
                  <div>
                    <h3 className="text-sm font-medium text-muted-foreground">
                      Call Sign
                    </h3>
                    <p className="mt-1">{document.callSign}</p>
                  </div>
                  <div>
                    <h3 className="text-sm font-medium text-muted-foreground">
                      Port Registry
                    </h3>
                    <p className="mt-1">{document.portRegistry}</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Security Information</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <h3 className="text-sm font-medium text-muted-foreground">
                      Security Start Date
                    </h3>
                    <p className="mt-1">
                      {formatDate(document.securityStartDate)}
                    </p>
                  </div>
                  <div>
                    <h3 className="text-sm font-medium text-muted-foreground">
                      Security End Date
                    </h3>
                    <p className="mt-1">
                      {formatDate(document.securityEndDate)}
                    </p>
                  </div>
                  <div>
                    <h3 className="text-sm font-medium text-muted-foreground">
                      Insurer Address
                    </h3>
                    <p className="mt-1">{document.insurerAddress}</p>
                  </div>
                  <div>
                    <h3 className="text-sm font-medium text-muted-foreground">
                      Date NR Entry
                    </h3>
                    <p className="mt-1">{formatDate(document.dateNREntry)}</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {document.additionalDocs && document.additionalDocs.length > 0 && (
              <Card>
                <CardHeader>
                  <CardTitle>Additional Documents</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="overflow-x-auto">
                    <table className="w-full text-sm">
                      <thead>
                        <tr className="border-b">
                          <th className="text-left py-3 px-4">Document Type</th>
                          <th className="text-left py-3 px-4">Name</th>
                        </tr>
                      </thead>
                      <tbody>
                        {document.additionalDocs.map((doc, index) => (
                          <tr key={index} className="border-b">
                            <td className="py-3 px-4">{doc.docNo}</td>
                            <td className="py-3 px-4">{doc.docName}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </CardContent>
              </Card>
            )}
          </div>
        ) : documentNo ? (
          <div className="text-center py-8">
            <h2 className="text-2xl font-bold mb-4">Document Not Found</h2>
            <p>No document found with the provided document number.</p>
          </div>
        ) : (
          <div className="text-center py-8">
            <h2 className="text-2xl font-bold mb-4">Enter Document Number</h2>
            <p>Please enter a document number to verify ship information.</p>
          </div>
        )}
      </div>
    </div>
  );
}

export default function ShipPage() {
  return (
    <Suspense
      fallback={
        <div className="container mx-auto px-4 py-8">
          <Skeleton className="h-8 w-64 mx-auto mb-8" />
          <Skeleton className="h-32 w-full mb-8" />
          <div className="space-y-4">
            <Skeleton className="h-64 w-full" />
            <Skeleton className="h-64 w-full" />
          </div>
        </div>
      }
    >
      <ShipPageContent />
    </Suspense>
  );
}
