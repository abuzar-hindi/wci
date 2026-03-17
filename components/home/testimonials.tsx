'use client'

import { Badge } from '@/components/ui/badge'
import { Card, CardContent } from '@/components/ui/card'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { Star, Quote } from 'lucide-react'

const testimonials = [
  {
    name: 'Priya Sharma',
    course: 'ADCA Graduate',
    content: 'The practical training at World Computer Institute helped me land my first job as a data entry operator. The faculty is very supportive and patient with beginners like me.',
    initials: 'PS',
    rating: 5,
  },
  {
    name: 'Rahul Kumar',
    course: 'Tally Course',
    content: 'I completed Tally with GST course here and now I am working as an accountant in a reputed firm. The course content was up-to-date and practical-oriented.',
    initials: 'RK',
    rating: 5,
  },
  {
    name: 'Anita Verma',
    course: 'DCA Graduate',
    content: 'Best computer institute in the area! The flexible timing helped me complete my course while studying for my degree. Highly recommended for students.',
    initials: 'AV',
    rating: 5,
  },
  {
    name: 'Suresh Patel',
    course: 'CCC Course',
    content: 'Excellent teaching methodology. The teachers explain complex topics in simple language. I passed my CCC exam with a great score thanks to their guidance.',
    initials: 'SP',
    rating: 5,
  },
]

export function Testimonials() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-secondary/50 to-background py-20 lg:py-28">
      {/* Background Pattern */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,_var(--tw-gradient-stops))] from-primary/5 via-transparent to-transparent" />
      
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-16 text-center">
          <Badge variant="outline" className="mb-4 px-4 py-2">Testimonials</Badge>
          <h2 className="text-balance text-3xl font-bold text-foreground sm:text-4xl lg:text-5xl">
            What Our Students Say
          </h2>
          <p className="mx-auto mt-6 max-w-2xl text-lg text-muted-foreground">
            Hear from our graduates who have successfully built their careers 
            after completing courses at World Computer Institute.
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {testimonials.map((testimonial, index) => (
            <Card 
              key={testimonial.name} 
              className="group relative overflow-hidden border-none shadow-lg transition-all duration-300 hover-lift"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <CardContent className="relative p-6">
                {/* Quote Icon */}
                <Quote className="absolute right-4 top-4 h-10 w-10 text-primary/10 transition-colors group-hover:text-primary/20" />
                
                {/* Rating */}
                <div className="mb-4 flex gap-1">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                
                {/* Content */}
                <p className="mb-6 text-muted-foreground leading-relaxed">
                  {'"'}{testimonial.content}{'"'}
                </p>
                
                {/* Author */}
                <div className="flex items-center gap-3">
                  <Avatar className="h-12 w-12 ring-2 ring-primary/20">
                    <AvatarFallback className="bg-primary/10 text-primary font-semibold">
                      {testimonial.initials}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <p className="font-semibold text-foreground">{testimonial.name}</p>
                    <p className="text-sm text-primary">{testimonial.course}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
