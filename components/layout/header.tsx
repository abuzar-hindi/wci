'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet'
import { Menu, GraduationCap, Phone, Mail, ChevronRight } from 'lucide-react'
import { cn } from '@/lib/utils'

const navLinks = [
  { href: '/', label: 'Home' },
  { href: '/about', label: 'About' },
  { href: '/courses', label: 'Courses' },
  { href: '/gallery', label: 'Gallery' },
  { href: '/admission', label: 'Admission' },
  { href: '/verify-certificate', label: 'Verify Certificate' },
  { href: '/contact', label: 'Contact' },
]

export function Header() {
  const [isOpen, setIsOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const pathname = usePathname()

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <>
      {/* Top Bar */}
      <div className="hidden bg-primary py-2 text-primary-foreground lg:block">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 text-sm sm:px-6 lg:px-8">
          <div className="flex items-center gap-6">
            <a href="tel:+919876543210" className="flex items-center gap-2 transition-opacity hover:opacity-80">
              <Phone className="h-4 w-4" />
              <span>+91 98765 43210</span>
            </a>
            <a href="mailto:info@worldcomputer.in" className="flex items-center gap-2 transition-opacity hover:opacity-80">
              <Mail className="h-4 w-4" />
              <span>info@worldcomputer.in</span>
            </a>
          </div>
          <div className="flex items-center gap-4">
            <span>Mon - Sat: 9:00 AM - 7:00 PM</span>
          </div>
        </div>
      </div>

      {/* Main Header */}
      <header className={cn(
        "sticky top-0 z-50 w-full transition-all duration-300",
        scrolled 
          ? "border-b border-border bg-background/95 shadow-sm backdrop-blur supports-[backdrop-filter]:bg-background/80" 
          : "bg-background"
      )}>
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex h-20 items-center justify-between">
            {/* Logo */}
            <Link href="/" className="group flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary shadow-lg shadow-primary/25 transition-transform group-hover:scale-105">
                <GraduationCap className="h-7 w-7 text-primary-foreground" />
              </div>
              <div className="hidden sm:block">
                <p className="text-xl font-bold text-foreground">World Computer</p>
                <p className="text-sm font-medium text-primary">Institute</p>
              </div>
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden items-center gap-1 lg:flex">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className={cn(
                    "relative px-4 py-2 text-sm font-medium transition-colors rounded-lg",
                    pathname === link.href 
                      ? "text-primary bg-primary/10" 
                      : "text-muted-foreground hover:text-primary hover:bg-primary/5"
                  )}
                >
                  {link.label}
                  {pathname === link.href && (
                    <span className="absolute bottom-0 left-1/2 h-0.5 w-8 -translate-x-1/2 rounded-full bg-primary" />
                  )}
                </Link>
              ))}
            </nav>

            {/* CTA Button */}
            <div className="hidden items-center gap-4 lg:flex">
              <Button size="lg" className="px-6 shadow-lg shadow-primary/25" asChild>
                <Link href="/admission">
                  Apply Now
                  <ChevronRight className="ml-1 h-4 w-4" />
                </Link>
              </Button>
            </div>

            {/* Mobile Menu */}
            <Sheet open={isOpen} onOpenChange={setIsOpen}>
              <SheetTrigger asChild className="lg:hidden">
                <Button variant="ghost" size="icon" className="h-12 w-12">
                  <Menu className="h-6 w-6" />
                  <span className="sr-only">Toggle menu</span>
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-[320px] p-0">
                <div className="flex h-full flex-col">
                  {/* Mobile Header */}
                  <div className="border-b border-border p-6">
                    <Link href="/" onClick={() => setIsOpen(false)} className="flex items-center gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary">
                        <GraduationCap className="h-6 w-6 text-primary-foreground" />
                      </div>
                      <div>
                        <p className="font-bold text-foreground">World Computer</p>
                        <p className="text-sm text-primary">Institute</p>
                      </div>
                    </Link>
                  </div>

                  {/* Mobile Nav */}
                  <nav className="flex-1 space-y-1 p-4">
                    {navLinks.map((link) => (
                      <Link
                        key={link.href}
                        href={link.href}
                        onClick={() => setIsOpen(false)}
                        className={cn(
                          "flex items-center justify-between rounded-lg px-4 py-3 text-base font-medium transition-colors",
                          pathname === link.href 
                            ? "bg-primary/10 text-primary" 
                            : "text-foreground hover:bg-secondary"
                        )}
                      >
                        {link.label}
                        <ChevronRight className="h-5 w-5 text-muted-foreground" />
                      </Link>
                    ))}
                  </nav>

                  {/* Mobile Footer */}
                  <div className="border-t border-border p-4 space-y-4">
                    <a href="tel:+919876543210" className="flex items-center gap-3 text-muted-foreground">
                      <Phone className="h-5 w-5" />
                      <span>+91 98765 43210</span>
                    </a>
                    <a href="mailto:info@worldcomputer.in" className="flex items-center gap-3 text-muted-foreground">
                      <Mail className="h-5 w-5" />
                      <span>info@worldcomputer.in</span>
                    </a>
                    <Button asChild className="w-full" size="lg">
                      <Link href="/admission" onClick={() => setIsOpen(false)}>
                        Apply Now
                      </Link>
                    </Button>
                  </div>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </header>
    </>
  )
}
