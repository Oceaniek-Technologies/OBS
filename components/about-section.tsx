import { Anchor, Shield, Award } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

export function AboutSection() {
  return (
    <section className="py-16 md:py-24">
      <div className="container">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">About OBS</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Oceaniek Bureau Of Shipping (OBS) is a leading classification society providing maritime services to ensure
            safety, security, and environmental protection.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <Card>
            <CardHeader className="pb-2">
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mb-4">
                <Anchor className="w-6 h-6 text-primary" />
              </div>
              <CardTitle>Maritime Excellence</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">
                With decades of experience in the maritime industry, we provide comprehensive certification and
                documentation services for vessels worldwide.
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-2">
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mb-4">
                <Shield className="w-6 h-6 text-primary" />
              </div>
              <CardTitle>Safety Standards</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">
                We uphold the highest safety standards in the industry, ensuring all certified vessels meet
                international regulations and requirements.
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-2">
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mb-4">
                <Award className="w-6 h-6 text-primary" />
              </div>
              <CardTitle>Global Recognition</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">
                OBS certificates are recognized globally, providing ship owners with the credentials needed for
                international maritime operations.
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}
