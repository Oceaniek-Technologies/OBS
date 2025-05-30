import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Search, ArrowLeft, FileX } from "lucide-react"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"

export default function NotFound() {
  return (
    <main className="min-h-screen flex flex-col">
      <Navbar />

      <section className="flex-1 py-20">
        <div className="container">
          <div className="max-w-md mx-auto text-center">
            <Card>
              <CardHeader>
                <div className="w-16 h-16 rounded-full bg-muted flex items-center justify-center mx-auto mb-4">
                  <FileX className="h-8 w-8 text-muted-foreground" />
                </div>
                <CardTitle className="text-2xl">Document Not Found</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-muted-foreground">
                  We couldn't find a certificate with the provided document number. Please check the number and try
                  again.
                </p>

                <div className="space-y-2">
                  <Button asChild className="w-full">
                    <Link href="/">
                      <Search className="mr-2 h-4 w-4" />
                      Search Again
                    </Link>
                  </Button>

                  <Button variant="outline" asChild className="w-full">
                    <Link href="/verify">
                      <ArrowLeft className="mr-2 h-4 w-4" />
                      Back to Verify
                    </Link>
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
