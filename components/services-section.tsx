import { FileText, Search, ShieldCheck } from "lucide-react"
import { Button } from "@/components/ui/button"

export function ServicesSection() {
  return (
    <section className="py-16 md:py-24 bg-muted">
      <div className="container">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Our Services</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Comprehensive maritime documentation and certification services for ship owners and operators.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <img 
              src="/54.jpg"
              alt="Ship Certification Process"
              className="rounded-lg shadow-lg w-full h-auto"
            />
          </div>

          <div className="space-y-8">
            <div className="flex gap-4">
              <div className="w-12 h-12 rounded-full bg-primary flex items-center justify-center flex-shrink-0">
                <FileText className="w-6 h-6 text-white" />
              </div>
              <div>
                <h3 className="text-xl font-bold mb-2">Ship Certification</h3>
                <p className="text-muted-foreground">
                  We provide comprehensive certification services including security certificates, pollution prevention
                  certificates, and safety management certificates.
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="w-12 h-12 rounded-full bg-primary flex items-center justify-center flex-shrink-0">
                <Search className="w-6 h-6 text-white" />
              </div>
              <div>
                <h3 className="text-xl font-bold mb-2">Document Verification</h3>
                <p className="text-muted-foreground">
                  Our online verification system allows instant validation of ship certificates, ensuring authenticity
                  and compliance.
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="w-12 h-12 rounded-full bg-primary flex items-center justify-center flex-shrink-0">
                <ShieldCheck className="w-6 h-6 text-white" />
              </div>
              <div>
                <h3 className="text-xl font-bold mb-2">Compliance Management</h3>
                <p className="text-muted-foreground">
                  We help ship owners maintain compliance with international maritime regulations and standards.
                </p>
              </div>
            </div>

            <Button className="bg-secondary text-primary hover:bg-secondary/90">Learn More About Our Services</Button>
          </div>
        </div>
      </div>
    </section>
  )
}
