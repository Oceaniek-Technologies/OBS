import Link from "next/link"
import Image from "next/image"
import { Facebook, Twitter, Linkedin, Mail, Phone, MapPin } from "lucide-react"

export function Footer() {
  return (
    <footer className="bg-primary text-white">
      <div className="container py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16">
          <div>
            <Image
              src="/images/OBS.png"
              alt="OBS Logo"
              width={150}
              height={50}
              className=" mb-4  p-2 rounded"
            />
            <p className="text-white/80 mt-4">
              Oceaniek Bureau Of Shipping provides comprehensive maritime certification and documentation services
              globally.
            </p>
            <div className="flex gap-4 mt-6">
              <Link href="#" className="text-white/80 hover:text-secondary">
                <Facebook className="w-5 h-5" />
              </Link>
              <Link href="#" className="text-white/80 hover:text-secondary">
                <Twitter className="w-5 h-5" />
              </Link>
              <Link href="#" className="text-white/80 hover:text-secondary">
                <Linkedin className="w-5 h-5" />
              </Link>
            </div>
          </div>

          <div>
            <h3 className="font-bold text-lg mb-4">Quick Links</h3>
            <ul className="space-y-3">
              <li>
                <Link href="/" className="text-white/80 hover:text-secondary">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/about" className="text-white/80 hover:text-secondary">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/services" className="text-white/80 hover:text-secondary">
                  Services
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-white/80 hover:text-secondary">
                  Contact
                </Link>
              </li>
              <li>
                <Link href="/verify" className="text-white/80 hover:text-secondary">
                  Verify Certificate
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-bold text-lg mb-4">Services</h3>
            <ul className="space-y-3">
              <li>
                <Link href="/services/certification" className="text-white/80 hover:text-secondary">
                  Ship Certification
                </Link>
              </li>
              <li>
                <Link href="/services/verification" className="text-white/80 hover:text-secondary">
                  Document Verification
                </Link>
              </li>
              <li>
                <Link href="/services/compliance" className="text-white/80 hover:text-secondary">
                  Compliance Management
                </Link>
              </li>
              <li>
                <Link href="/services/inspection" className="text-white/80 hover:text-secondary">
                  Ship Inspection
                </Link>
              </li>
              <li>
                <Link href="/services/consulting" className="text-white/80 hover:text-secondary">
                  Maritime Consulting
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-bold text-lg mb-4">Contact Us</h3>
            <ul className="space-y-3">
              <li className="flex gap-3">
                <MapPin className="w-5 h-5 text-secondary flex-shrink-0" />
                <span className="text-white/80">123 Maritime Avenue, Port City, PC 12345</span>
              </li>
              <li className="flex gap-3">
                <Phone className="w-5 h-5 text-secondary flex-shrink-0" />
                <span className="text-white/80">+1 (234) 567-8900</span>
              </li>
              <li className="flex gap-3">
                <Mail className="w-5 h-5 text-secondary flex-shrink-0" />
                <span className="text-white/80">info@oceaniekshipping.com</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 mt-12 pt-6 text-center text-white/60">
          <p>© {new Date().getFullYear()} Oceaniek Bureau Of Shipping. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}
