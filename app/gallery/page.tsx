'use client'

import { useState } from 'react'
import Image from 'next/image'
import { Header } from '@/components/layout/header'
import { Footer } from '@/components/layout/footer'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Dialog, DialogContent } from '@/components/ui/dialog'
import { X, ChevronLeft, ChevronRight, ZoomIn } from 'lucide-react'

const galleryImages = [
  {
    src: '/images/computer-lab.jpg',
    alt: 'Modern Computer Lab',
    category: 'Infrastructure',
  },
  {
    src: '/images/classroom.jpg',
    alt: 'Classroom Session',
    category: 'Classes',
  },
  {
    src: '/images/hero-students.jpg',
    alt: 'Students Learning',
    category: 'Students',
  },
  {
    src: '/images/certificate-ceremony.jpg',
    alt: 'Certificate Distribution',
    category: 'Events',
  },
  {
    src: '/images/student-activity.jpg',
    alt: 'Group Project Work',
    category: 'Activities',
  },
  {
    src: '/images/typing-class.jpg',
    alt: 'Typing Practice Session',
    category: 'Classes',
  },
  {
    src: '/images/tally-course.jpg',
    alt: 'Tally Training',
    category: 'Classes',
  },
  {
    src: '/images/founder.jpg',
    alt: 'Our Founder',
    category: 'Team',
  },
]

const categories = ['All', 'Infrastructure', 'Classes', 'Students', 'Events', 'Activities', 'Team']

export default function GalleryPage() {
  const [selectedImage, setSelectedImage] = useState<number | null>(null)
  const [activeCategory, setActiveCategory] = useState('All')

  const filteredImages = activeCategory === 'All' 
    ? galleryImages 
    : galleryImages.filter(img => img.category === activeCategory)

  const openLightbox = (index: number) => {
    setSelectedImage(index)
  }

  const closeLightbox = () => {
    setSelectedImage(null)
  }

  const goToPrevious = () => {
    if (selectedImage !== null) {
      setSelectedImage(selectedImage === 0 ? filteredImages.length - 1 : selectedImage - 1)
    }
  }

  const goToNext = () => {
    if (selectedImage !== null) {
      setSelectedImage(selectedImage === filteredImages.length - 1 ? 0 : selectedImage + 1)
    }
  }

  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative overflow-hidden bg-gradient-to-br from-primary/5 via-background to-accent/5 py-16 lg:py-24">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-primary/10 via-transparent to-transparent" />
          <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-3xl text-center">
              <Badge variant="outline" className="mb-4 px-4 py-2">Gallery</Badge>
              <h1 className="text-balance text-4xl font-bold text-foreground sm:text-5xl">
                Our Institute Gallery
              </h1>
              <p className="mt-6 text-lg text-muted-foreground">
                Take a visual tour of World Computer Institute. Explore our modern facilities, 
                classroom sessions, student activities, and memorable events.
              </p>
            </div>
          </div>
        </section>

        {/* Category Filter */}
        <section className="border-b border-border py-6">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-wrap justify-center gap-2">
              {categories.map((category) => (
                <Button
                  key={category}
                  variant={activeCategory === category ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => setActiveCategory(category)}
                  className="rounded-full"
                >
                  {category}
                </Button>
              ))}
            </div>
          </div>
        </section>

        {/* Gallery Grid */}
        <section className="py-16 lg:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {filteredImages.map((image, index) => (
                <div
                  key={index}
                  className="group relative aspect-[4/3] cursor-pointer overflow-hidden rounded-2xl shadow-lg transition-all duration-300 hover-lift"
                  onClick={() => openLightbox(index)}
                >
                  <Image
                    src={image.src}
                    alt={image.alt}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-foreground/80 via-foreground/20 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                  <div className="absolute inset-0 flex flex-col items-center justify-center opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                    <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-primary text-primary-foreground">
                      <ZoomIn className="h-6 w-6" />
                    </div>
                    <p className="px-4 text-center font-medium text-background">{image.alt}</p>
                    <Badge className="mt-2" variant="secondary">{image.category}</Badge>
                  </div>
                </div>
              ))}
            </div>

            {filteredImages.length === 0 && (
              <div className="py-20 text-center">
                <p className="text-muted-foreground">No images found in this category.</p>
              </div>
            )}
          </div>
        </section>

        {/* Lightbox Dialog */}
        <Dialog open={selectedImage !== null} onOpenChange={closeLightbox}>
          <DialogContent className="max-w-5xl border-none bg-transparent p-0 shadow-none">
            <div className="relative">
              {/* Close Button */}
              <Button
                variant="ghost"
                size="icon"
                className="absolute -right-2 -top-12 h-10 w-10 rounded-full bg-background/20 text-background hover:bg-background/40"
                onClick={closeLightbox}
              >
                <X className="h-6 w-6" />
              </Button>

              {/* Navigation Buttons */}
              <Button
                variant="ghost"
                size="icon"
                className="absolute left-2 top-1/2 z-10 h-12 w-12 -translate-y-1/2 rounded-full bg-background/20 text-background hover:bg-background/40"
                onClick={goToPrevious}
              >
                <ChevronLeft className="h-8 w-8" />
              </Button>
              <Button
                variant="ghost"
                size="icon"
                className="absolute right-2 top-1/2 z-10 h-12 w-12 -translate-y-1/2 rounded-full bg-background/20 text-background hover:bg-background/40"
                onClick={goToNext}
              >
                <ChevronRight className="h-8 w-8" />
              </Button>

              {/* Image */}
              {selectedImage !== null && (
                <div className="relative aspect-video overflow-hidden rounded-2xl">
                  <Image
                    src={filteredImages[selectedImage].src}
                    alt={filteredImages[selectedImage].alt}
                    fill
                    className="object-contain"
                  />
                </div>
              )}

              {/* Caption */}
              {selectedImage !== null && (
                <div className="mt-4 text-center">
                  <p className="text-lg font-medium text-background">
                    {filteredImages[selectedImage].alt}
                  </p>
                  <p className="text-sm text-background/70">
                    {selectedImage + 1} of {filteredImages.length}
                  </p>
                </div>
              )}
            </div>
          </DialogContent>
        </Dialog>
      </main>
      <Footer />
    </div>
  )
}
