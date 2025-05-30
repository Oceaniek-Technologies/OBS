import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { FileText, Search, ShieldCheck, Anchor, Clipboard, LifeBuoy, BookOpen, Ship, CheckCircle } from "lucide-react"

export default function ServicesPage() {
  return (
    <main className="min-h-screen flex flex-col">
      <Navbar />

      <section className="h-[70vh] flex justify-center align-middle items-center py-20 bg-gradient-to-b from-primary/90 via-primary/70 to-primary/50">
        <div className="container relative z-10">
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6">Our Services</h1>
            <p className="text-lg text-white/80 max-w-2xl">
              Comprehensive maritime documentation and certification services for ship owners and operators worldwide.
            </p>
          </div>
        </div>
        <div className="absolute inset-0 bg-[url('/abstract-ocean-waves.png')] opacity-20 bg-cover bg-center mix-blend-overlay"></div>
      </section>

      <section className="py-16 md:py-24">
        <div className="container">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Core Services</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Our comprehensive range of maritime certification and documentation services.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card>
              <CardHeader className="pb-2">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mb-4">
                  <FileText className="w-6 h-6 text-primary" />
                </div>
                <CardTitle>Ship Certification</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground mb-4">
                  We provide comprehensive certification services including security certificates, pollution prevention
                  certificates, and safety management certificates.
                </p>
                <ul className="space-y-2">
                  <li className="flex items-start">
                    <CheckCircle className="w-5 h-5 text-primary mr-2 flex-shrink-0 mt-0.5" />
                    <span>International Ship Security Certificate</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="w-5 h-5 text-primary mr-2 flex-shrink-0 mt-0.5" />
                    <span>Maritime Labour Certificate</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="w-5 h-5 text-primary mr-2 flex-shrink-0 mt-0.5" />
                    <span>Safety Management Certificate</span>
                  </li>
                </ul>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-2">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mb-4">
                  <Search className="w-6 h-6 text-primary" />
                </div>
                <CardTitle>Document Verification</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground mb-4">
                  Our online verification system allows instant validation of ship certificates, ensuring authenticity
                  and compliance.
                </p>
                <ul className="space-y-2">
                  <li className="flex items-start">
                    <CheckCircle className="w-5 h-5 text-primary mr-2 flex-shrink-0 mt-0.5" />
                    <span>Real-time certificate verification</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="w-5 h-5 text-primary mr-2 flex-shrink-0 mt-0.5" />
                    <span>Secure online database access</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="w-5 h-5 text-primary mr-2 flex-shrink-0 mt-0.5" />
                    <span>PDF document downloads</span>
                  </li>
                </ul>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-2">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mb-4">
                  <ShieldCheck className="w-6 h-6 text-primary" />
                </div>
                <CardTitle>Compliance Management</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground mb-4">
                  We help ship owners maintain compliance with international maritime regulations and standards.
                </p>
                <ul className="space-y-2">
                  <li className="flex items-start">
                    <CheckCircle className="w-5 h-5 text-primary mr-2 flex-shrink-0 mt-0.5" />
                    <span>Regulatory compliance assessment</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="w-5 h-5 text-primary mr-2 flex-shrink-0 mt-0.5" />
                    <span>Documentation management</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="w-5 h-5 text-primary mr-2 flex-shrink-0 mt-0.5" />
                    <span>Renewal notifications</span>
                  </li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-muted">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold mb-6">Ship Inspection Services</h2>
              <p className="text-muted-foreground mb-6">
                Our expert inspectors conduct thorough examinations of vessels to ensure they meet all safety,
                structural, and operational requirements. We provide detailed reports and recommendations to help
                maintain compliance with international standards.
              </p>
              <div className="space-y-4">
                <div className="flex gap-4">
                  <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center flex-shrink-0">
                    <Ship className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <h3 className="text-lg font-medium mb-1">Hull Inspections</h3>
                    <p className="text-muted-foreground">
                      Comprehensive assessment of the ship's hull structure and integrity.
                    </p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center flex-shrink-0">
                    <Anchor className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <h3 className="text-lg font-medium mb-1">Equipment Verification</h3>
                    <p className="text-muted-foreground">
                      Detailed inspection of all safety and navigation equipment onboard.
                    </p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center flex-shrink-0">
                    <LifeBuoy className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <h3 className="text-lg font-medium mb-1">Safety Systems Audit</h3>
                    <p className="text-muted-foreground">Evaluation of all safety systems and emergency procedures.</p>
                  </div>
                </div>
              </div>
              <Button className="mt-6 bg-secondary text-primary hover:bg-secondary/90">Request Inspection</Button>
            </div>
            <div> 
              <img
                src="/10598070.png"
                alt="Ship Inspection"
                className="rounded-lg shadow-lg w-full h-auto"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24">
        <div className="container">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Additional Services</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Beyond our core offerings, we provide specialized services to meet the diverse needs of the maritime
              industry.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="bg-muted p-6 rounded-lg">
              <div className="w-12 h-12 rounded-full bg-primary flex items-center justify-center mb-4">
                <Clipboard className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-xl font-bold mb-2">Audit Services</h3>
              <p className="text-muted-foreground">
                Comprehensive audits of safety management systems, security plans, and environmental management systems.
              </p>
            </div>

            <div className="bg-muted p-6 rounded-lg">
              <div className="w-12 h-12 rounded-full bg-primary flex items-center justify-center mb-4">
                <BookOpen className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-xl font-bold mb-2">Training Programs</h3>
              <p className="text-muted-foreground">
                Specialized training for ship personnel on safety procedures, documentation, and regulatory compliance.
              </p>
            </div>

            <div className="bg-muted p-6 rounded-lg">
              <div className="w-12 h-12 rounded-full bg-primary flex items-center justify-center mb-4">
                <FileText className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-xl font-bold mb-2">Technical Consulting</h3>
              <p className="text-muted-foreground">
                Expert advice on vessel design, construction, and modification to meet international standards.
              </p>
            </div>

            <div className="bg-muted p-6 rounded-lg">
              <div className="w-12 h-12 rounded-full bg-primary flex items-center justify-center mb-4">
                <ShieldCheck className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-xl font-bold mb-2">Risk Assessment</h3>
              <p className="text-muted-foreground">
                Comprehensive evaluation of potential risks and development of mitigation strategies.
              </p>
            </div>

            <div className="bg-muted p-6 rounded-lg">
              <div className="w-12 h-12 rounded-full bg-primary flex items-center justify-center mb-4">
                <Search className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-xl font-bold mb-2">Pre-purchase Inspections</h3>
              <p className="text-muted-foreground">
                Detailed vessel inspections for potential buyers to assess condition and compliance status.
              </p>
            </div>

            <div className="bg-muted p-6 rounded-lg">
              <div className="w-12 h-12 rounded-full bg-primary flex items-center justify-center mb-4">
                <Anchor className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-xl font-bold mb-2">Emergency Response</h3>
              <p className="text-muted-foreground">
                Rapid response services for maritime emergencies, including documentation and compliance support.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-yellow-600 text-white">
        <div className="container">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">Ready to Get Started?</h2>
            <p className="text-white/80 mb-8">
              Contact us today to learn more about our services and how we can help ensure your vessels meet all
              necessary safety and regulatory requirements.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button className="bg-white text-primary hover:bg-white/90" size="lg" asChild>
                <a href="/contact">Contact Us</a>
              </Button>
              <Button variant="outline" className="border-white text-primary hover:bg-white/10" size="lg" asChild>
                <a href="/verify">Verify Certificate</a>
              </Button>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}