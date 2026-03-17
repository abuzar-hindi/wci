import { Metadata } from 'next'
import Link from 'next/link'
import Image from 'next/image'
import { Header } from '@/components/layout/header'
import { Footer } from '@/components/layout/footer'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Clock, CheckCircle, ArrowRight, Monitor, Laptop, Calculator, Award, Keyboard, FileSpreadsheet } from 'lucide-react'
import { courses } from '@/lib/courses'

export const metadata: Metadata = {
  title: 'Our Courses - World Computer Institute',
  description: 'Explore our comprehensive computer courses including ADCA, DCA, Tally with GST, CCC, Basic Computer, and MS Office.',
}

const courseIcons: Record<string, React.ComponentType<{ className?: string }>> = {
  'ADCA': Monitor,
  'DCA': Laptop,
  'Tally': Calculator,
  'CCC': Award,
  'Basic Computer': Keyboard,
  'MS Office': FileSpreadsheet,
}

const courseImages: Record<string, string> = {
  'ADCA': '/images/computer-lab.jpg',
  'DCA': '/images/classroom.jpg',
  'Tally': '/images/tally-course.jpg',
  'CCC': '/images/typing-class.jpg',
  'Basic Computer': '/images/student-activity.jpg',
  'MS Office': '/images/hero-students.jpg',
}

export default function CoursesPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative overflow-hidden bg-gradient-to-br from-primary/5 via-background to-accent/5 py-16 lg:py-24">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-primary/10 via-transparent to-transparent" />
          <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-3xl text-center">
              <Badge variant="outline" className="mb-4 px-4 py-2">Our Courses</Badge>
              <h1 className="text-balance text-4xl font-bold text-foreground sm:text-5xl">
                Comprehensive Computer Courses
              </h1>
              <p className="mt-6 text-lg text-muted-foreground">
                Choose from our range of government-recognized courses designed to 
                equip you with the skills needed for a successful career in IT.
              </p>
            </div>
          </div>
        </section>

        {/* Courses Grid */}
        <section className="py-16 lg:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid gap-8 lg:grid-cols-2">
              {courses.map((course) => {
                const IconComponent = courseIcons[course.name] || Monitor
                const imageUrl = courseImages[course.name] || '/images/computer-lab.jpg'
                
                return (
                  <Card key={course.id} className="group overflow-hidden border-none shadow-lg transition-all duration-300 hover-lift">
                    <div className="grid md:grid-cols-5">
                      {/* Image */}
                      <div className="relative h-48 overflow-hidden md:col-span-2 md:h-auto">
                        <Image
                          src={imageUrl}
                          alt={course.fullName}
                          fill
                          className="object-cover transition-transform duration-500 group-hover:scale-110"
                        />
                        <div className="absolute inset-0 bg-gradient-to-r from-transparent to-foreground/10 md:bg-gradient-to-t" />
                        <div className="absolute left-4 top-4 flex h-12 w-12 items-center justify-center rounded-xl bg-primary text-primary-foreground shadow-lg">
                          <IconComponent className="h-6 w-6" />
                        </div>
                      </div>

                      {/* Content */}
                      <CardContent className="flex flex-col p-6 md:col-span-3">
                        <div className="mb-4 flex flex-wrap items-center gap-3">
                          <Badge className="bg-primary text-primary-foreground">{course.name}</Badge>
                          <div className="flex items-center gap-2 rounded-full bg-secondary px-3 py-1 text-sm">
                            <Clock className="h-4 w-4 text-primary" />
                            <span className="text-muted-foreground">{course.duration}</span>
                          </div>
                        </div>
                        
                        <h3 className="mb-2 text-xl font-bold text-foreground">
                          {course.fullName}
                        </h3>
                        
                        <p className="mb-4 text-muted-foreground">
                          {course.description}
                        </p>

                        <h4 className="mb-3 font-semibold text-foreground">Topics Covered:</h4>
                        <ul className="mb-6 grid flex-1 gap-2 sm:grid-cols-2">
                          {course.topics.slice(0, 6).map((topic) => (
                            <li key={topic} className="flex items-center gap-2 text-sm text-muted-foreground">
                              <CheckCircle className="h-4 w-4 shrink-0 text-primary" />
                              <span>{topic}</span>
                            </li>
                          ))}
                        </ul>
                        
                        <Button asChild className="w-full sm:w-auto">
                          <Link href="/admission">
                            Enroll Now
                            <ArrowRight className="ml-2 h-4 w-4" />
                          </Link>
                        </Button>
                      </CardContent>
                    </div>
                  </Card>
                )
              })}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="relative overflow-hidden bg-primary py-16 text-primary-foreground">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_right,_var(--tw-gradient-stops))] from-accent/20 via-transparent to-transparent" />
          <div className="relative mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
            <h2 className="text-balance text-3xl font-bold sm:text-4xl">
              Not Sure Which Course to Choose?
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-primary-foreground/80">
              Contact us for a free counseling session. Our experts will help you 
              choose the right course based on your goals and background.
            </p>
            <div className="mt-8 flex flex-col justify-center gap-4 sm:flex-row">
              <Button size="lg" variant="secondary" asChild>
                <Link href="/contact">Get Free Counseling</Link>
              </Button>
              <Button size="lg" variant="outline" className="border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10" asChild>
                <a href="tel:+919876543210">Call: +91 98765 43210</a>
              </Button>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}
