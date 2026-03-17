'use client'

import Link from 'next/link'
import Image from 'next/image'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent } from '@/components/ui/card'
import { ArrowRight, CheckCircle, Play, BookOpen, Award, ShieldCheck } from 'lucide-react'

export function HeroSection() {
  return (
    <section className="relative min-h-[90vh] overflow-hidden">
      {/* Animated Gradient Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-accent/5 to-secondary" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-primary/10 via-transparent to-transparent" />
      
      {/* Floating Shapes */}
      <div className="absolute left-10 top-20 h-72 w-72 rounded-full bg-primary/5 blur-3xl" />
      <div className="absolute bottom-20 right-10 h-96 w-96 rounded-full bg-accent/5 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-20">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          {/* Content */}
          <div className="space-y-8 animate-slide-up">
            <Badge variant="secondary" className="w-fit gap-2 px-4 py-2 text-sm font-medium">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-75"></span>
                <span className="relative inline-flex h-2 w-2 rounded-full bg-primary"></span>
              </span>
              Admissions Open for 2026
            </Badge>
            
            <div className="space-y-4">
              <h1 className="text-balance text-4xl font-bold tracking-tight text-foreground sm:text-5xl lg:text-6xl">
                <span className="gradient-text">World Computer</span>
                <br />
                Institute
              </h1>
              <p className="text-xl font-medium text-primary sm:text-2xl">
                Professional Computer Training for the Future
              </p>
            </div>
            
            <p className="max-w-lg text-lg leading-relaxed text-muted-foreground">
              Join our institute and gain industry-relevant skills with comprehensive 
              computer courses. Government recognized certifications with 100% placement assistance.
            </p>

            <ul className="space-y-3">
              {[
                'Government Recognized Certifications',
                'Experienced Faculty Members',
                'Hands-on Practical Training',
                '100% Placement Assistance',
              ].map((item, index) => (
                <li 
                  key={item} 
                  className="flex items-center gap-3 text-muted-foreground"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <div className="flex h-6 w-6 items-center justify-center rounded-full bg-primary/10">
                    <CheckCircle className="h-4 w-4 text-primary" />
                  </div>
                  <span className="font-medium">{item}</span>
                </li>
              ))}
            </ul>

            <div className="flex flex-wrap gap-4">
              <Button size="lg" className="gap-2 px-8 text-base shadow-lg shadow-primary/25 transition-all hover:shadow-xl hover:shadow-primary/30" asChild>
                <Link href="/courses">
                  <BookOpen className="h-5 w-5" />
                  View Courses
                </Link>
              </Button>
              <Button size="lg" variant="outline" className="gap-2 px-8 text-base" asChild>
                <Link href="/verify-certificate">
                  <ShieldCheck className="h-5 w-5" />
                  Verify Certificate
                </Link>
              </Button>
              <Button size="lg" variant="secondary" className="gap-2 px-8 text-base" asChild>
                <Link href="/admission">
                  Apply for Admission
                  <ArrowRight className="h-5 w-5" />
                </Link>
              </Button>
            </div>
          </div>

          {/* Right Side - Image and Founder Card */}
          <div className="relative animate-fade-in lg:pl-8">
            {/* Main Image */}
            <div className="relative overflow-hidden rounded-3xl shadow-2xl">
              <Image
                src="/images/hero-students.jpg"
                alt="Students learning at World Computer Institute"
                width={600}
                height={450}
                className="h-auto w-full object-cover"
                priority
              />
              <div className="absolute inset-0 bg-gradient-to-t from-foreground/20 to-transparent" />
              
              {/* Play Button Overlay */}
              <div className="absolute inset-0 flex items-center justify-center">
                <button className="group flex h-20 w-20 items-center justify-center rounded-full bg-primary/90 text-primary-foreground shadow-lg transition-all hover:bg-primary hover:scale-110">
                  <Play className="h-8 w-8 translate-x-0.5" fill="currentColor" />
                </button>
              </div>
            </div>

            {/* Founder Card */}
            <Card className="absolute -bottom-6 -left-6 w-64 border-none shadow-xl hover-lift sm:w-72">
              <CardContent className="flex items-center gap-4 p-4">
                <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-full ring-4 ring-primary/20">
                  <Image
                    src="/images/founder.jpg"
                    alt="Founder - Mr. Rajesh Kumar"
                    fill
                    className="object-cover"
                  />
                </div>
                <div>
                  <p className="font-semibold text-foreground">Mr. Rajesh Kumar</p>
                  <p className="text-sm text-primary">Founder & Director</p>
                  <p className="mt-1 text-xs text-muted-foreground">15+ Years in Education</p>
                </div>
              </CardContent>
            </Card>

            {/* Stats Card */}
            <Card className="absolute -right-4 top-8 border-none shadow-xl hover-lift sm:right-0">
              <CardContent className="p-4">
                <div className="flex items-center gap-3">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary text-primary-foreground">
                    <Award className="h-6 w-6" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-foreground">500+</p>
                    <p className="text-sm text-muted-foreground">Students Trained</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Bottom Stats Bar */}
        <div className="mt-16 grid gap-6 rounded-2xl bg-card p-8 shadow-lg sm:grid-cols-2 lg:mt-20 lg:grid-cols-4">
          {[
            { value: '15+', label: 'Years Experience', icon: Award },
            { value: '500+', label: 'Students Trained', icon: CheckCircle },
            { value: '6+', label: 'Courses Offered', icon: BookOpen },
            { value: '95%', label: 'Placement Rate', icon: ShieldCheck },
          ].map((stat) => (
            <div key={stat.label} className="flex items-center gap-4">
              <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-primary/10">
                <stat.icon className="h-7 w-7 text-primary" />
              </div>
              <div>
                <p className="text-3xl font-bold text-foreground">{stat.value}</p>
                <p className="text-sm text-muted-foreground">{stat.label}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
