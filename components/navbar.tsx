"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import Image from "next/image"
import { cn } from "@/lib/utils" // Make sure you have this utility
import { Menu } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet"

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  
  // Add scroll event listener
useEffect(() => {
  if (typeof window !== "undefined") {
    const handleScroll = () => {
      const isScrolled = window.scrollY > 10
      setScrolled(isScrolled)
    }

    window.addEventListener("scroll", handleScroll)
    handleScroll()

    return () => {
      window.removeEventListener("scroll", handleScroll)
    }
  }
}, [])

  return (
    <header 
      className={`fixed top-0 z-50 w-full transition-all duration-300 ${
        scrolled 
          ? "bg-white shadow-sm" 
          : "bg-transparent"
      }`}
    >
      <div className="container my-4 flex h-16 items-center justify-between">
        <Link href="/" className="flex items-center gap-2">
          {scrolled ? (
            <Image src="/images/obs-logo.png" alt="OBS Logo" width={120} height={40} priority />
          ) : (
            <Image src="/images/OBS.png" alt="OBS Logo" width={120} height={40} priority />
          )}
        </Link>
        
        <nav className={`hidden md:flex gap-6 ${scrolled ? "text-black" : "text-white"}`}>
          <Link href="/" className="text-sm font-medium transition-colors hover:text-yellow-400">
            Home
          </Link>
          <Link href="/about" className="text-sm font-medium transition-colors hover:text-yellow-400">
            About Us
          </Link>
          <Link href="/services" className="text-sm font-medium transition-colors hover:text-yellow-400">
            Services
          </Link>
          <Link href="/contact" className="text-sm font-medium transition-colors hover:text-yellow-400">
            Contact
          </Link>
        </nav>
        
        <div className="hidden md:flex gap-4">
          <Button 
            variant="outline" 
            asChild 
            className={scrolled 
              ? "text-white bg-yellow-500 " 
              : "text-white bg-yellow-500 "
            }
          >
            <Link href="/admin/login">Admin Login</Link>
          </Button>
        </div>
        
        <Sheet open={isOpen} onOpenChange={setIsOpen}>
          <SheetTrigger asChild className="md:hidden">
            <Button 
              variant="ghost" 
              size="icon" 
              className={scrolled ? "text-black hover:bg-black/10" : "text-white hover:bg-white/10"}
            >
              <Menu className="h-5 w-5" />
              <span className="sr-only">Toggle menu</span>
            </Button>
          </SheetTrigger>
          <SheetContent side="right">
            <div className="flex flex-col gap-6 pt-6">
              <Link
                href="/"
                className="text-sm font-medium transition-colors hover:text-primary"
                onClick={() => setIsOpen(false)}
              >
                Home
              </Link>
              <Link
                href="/about"
                className="text-sm font-medium transition-colors hover:text-primary"
                onClick={() => setIsOpen(false)}
              >
                About Us
              </Link>
              <Link
                href="/services"
                className="text-sm font-medium transition-colors hover:text-primary"
                onClick={() => setIsOpen(false)}
              >
                Services
              </Link>
              <Link
                href="/contact"
                className="text-sm font-medium transition-colors hover:text-primary"
                onClick={() => setIsOpen(false)}
              >
                Contact
              </Link>
              <Button variant="outline" asChild>
                <Link href="/admin/login" onClick={() => setIsOpen(false)}>
                  Admin Login
                </Link>
              </Button>
            </div>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  )
}