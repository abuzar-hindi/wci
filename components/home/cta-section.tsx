import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { ArrowRight, Phone, MessageCircle } from 'lucide-react'

export function CTASection() {
  return (
    <section className="relative overflow-hidden py-20 lg:py-28">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary via-primary to-accent" />
      
      {/* Floating Elements */}
      <div className="absolute left-10 top-10 h-32 w-32 rounded-full bg-primary-foreground/10 blur-3xl" />
      <div className="absolute bottom-10 right-10 h-40 w-40 rounded-full bg-primary-foreground/10 blur-3xl" />
      
      <div className="relative mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
        <h2 className="text-balance text-3xl font-bold text-primary-foreground sm:text-4xl lg:text-5xl">
          Ready to Start Your Journey?
        </h2>
        <p className="mx-auto mt-6 max-w-2xl text-lg text-primary-foreground/80">
          Take the first step towards a successful career in IT. Join World Computer Institute 
          today and unlock your potential with our industry-focused training programs.
        </p>
        
        <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <Button 
            size="lg" 
            variant="secondary" 
            className="gap-2 px-8 text-base shadow-lg"
            asChild
          >
            <Link href="/admission">
              Apply for Admission
              <ArrowRight className="h-5 w-5" />
            </Link>
          </Button>
          <Button 
            size="lg" 
            variant="outline" 
            className="gap-2 border-primary-foreground/30 px-8 text-base text-primary-foreground hover:bg-primary-foreground/10" 
            asChild
          >
            <Link href="/contact">
              <MessageCircle className="h-5 w-5" />
              Contact Us
            </Link>
          </Button>
          <Button 
            size="lg" 
            variant="outline" 
            className="gap-2 border-primary-foreground/30 px-8 text-base text-primary-foreground hover:bg-primary-foreground/10" 
            asChild
          >
            <a href="tel:+919876543210">
              <Phone className="h-5 w-5" />
              Call Now
            </a>
          </Button>
        </div>

        {/* Trust Indicators */}
        <div className="mt-16 flex flex-wrap items-center justify-center gap-8 text-primary-foreground/60">
          <div className="flex items-center gap-2">
            <span className="text-2xl font-bold text-primary-foreground">500+</span>
            <span>Students Trained</span>
          </div>
          <div className="hidden h-6 w-px bg-primary-foreground/20 sm:block" />
          <div className="flex items-center gap-2">
            <span className="text-2xl font-bold text-primary-foreground">15+</span>
            <span>Years Experience</span>
          </div>
          <div className="hidden h-6 w-px bg-primary-foreground/20 sm:block" />
          <div className="flex items-center gap-2">
            <span className="text-2xl font-bold text-primary-foreground">95%</span>
            <span>Placement Rate</span>
          </div>
        </div>
      </div>
    </section>
  )
}
