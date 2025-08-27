"use client"

import { useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Menu, X, Globe, Truck } from "lucide-react"
import Image from "next/image";

export function Navigation() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  return (
    <nav className="bg-primary text-primary-foreground sticky top-0 z-50 shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          {/* <div className="flex items-center space-x-2">
            <div className="bg-primary-foreground text-primary p-2 rounded-lg">
              <Globe className="h-6 w-6" />
            </div>
            <div>
              <h1 className="text-xl font-bold">SODG</h1>
              <p className="text-xs opacity-90">World Wide Logistics</p>
            </div>
          </div> */}
          {/* Logo */}
          <div className="flex items-center space-x-2">
        <Image 
          src="/sodg_logo.png" 
          alt="SODG Logo" 
          width={64} 
          height={62} 
          className="rounded-md"
        />
        <div className="leading-tight">
          <h1 className="text-xl font-bold">SODG</h1>
          <p className="text-xs opacity-90">World Wide Logistics</p>
        </div>
      </div>


          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            <Link href="/" className="hover:text-accent-foreground transition-colors">
              Home
            </Link>
            <Link href="/about" className="hover:text-accent-foreground transition-colors">
              About
            </Link>
            <Link href="/contact" className="hover:text-accent-foreground transition-colors">
              Contact
            </Link>
            <Link href="/track">
              <Button variant="secondary" size="sm" className="flex items-center space-x-2">
                <Truck className="h-4 w-4" />
                <span>Track Your Shipment</span>
              </Button>
            </Link>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="text-primary-foreground hover:bg-primary-foreground/10"
            >
              {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </Button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden py-4 border-t border-primary-foreground/20">
            <div className="flex flex-col space-y-4">
              <Link
                href="/"
                className="hover:text-accent-foreground transition-colors"
                onClick={() => setIsMenuOpen(false)}
              >
                Home
              </Link>
              <Link
                href="/about"
                className="hover:text-accent-foreground transition-colors"
                onClick={() => setIsMenuOpen(false)}
              >
                About
              </Link>
              <Link
                href="/contact"
                className="hover:text-accent-foreground transition-colors"
                onClick={() => setIsMenuOpen(false)}
              >
                Contact
              </Link>
              <Link href="/track" onClick={() => setIsMenuOpen(false)}>
                <Button variant="secondary" size="sm" className="flex items-center space-x-2 w-fit">
                  <Truck className="h-4 w-4" />
                  <span>Track Your Shipment</span>
                </Button>
              </Link>
            </div>
          </div>
        )}
      </div>
    </nav>
  )
}
