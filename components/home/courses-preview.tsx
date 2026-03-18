"use client";

import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  ArrowRight,
  Clock,
  Monitor,
  Calculator,
  FileSpreadsheet,
  Keyboard,
  Laptop,
  Award,
} from "lucide-react";
import { courses } from "@/lib/courses";

const courseIcons: Record<
  string,
  React.ComponentType<{ className?: string }>
> = {
  Tally: Calculator,
  ADCA: Monitor,
  DCA: Laptop,
  CCC: Award,
  "Basic Computer": Keyboard,
  "MS Office": FileSpreadsheet,
};

const courseImages: Record<string, string> = {
  ADCA: "/images/classroom.jpg",
  Tally: "/images/tally-course.jpg",
  CCC: "/images/hero-students.jpg",
  DCA: "/images/computer-lab.jpeg",
  "Basic Computer": "/images/student-activity.jpg",
  "MS Office": "/images/hero-students.jpg",
};

export function CoursesPreview() {
  const featuredCourses = courses.slice(0, 4);

  return (
    <section className="relative overflow-hidden py-20 lg:py-28">
      {/* Background Pattern */}
      <div className="absolute inset-0 bg-gradient-to-b from-background via-secondary/30 to-background" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-16 text-center">
          <Badge variant="outline" className="mb-4 px-4 py-2">
            Our Courses
          </Badge>
          <h2 className="text-balance text-3xl font-bold italic text-purple-900 sm:text-4xl lg:text-5xl">
            Popular Computer Courses
          </h2>
          <p className="mx-auto mt-6 max-w-2xl text-md text-muted-foreground">
            Choose from our wide range of government-recognized computer courses
            designed to help you succeed in the digital world.
          </p>
        </div>

        <div className="grid gap-8 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
          {featuredCourses.map((course, index) => {
            const IconComponent = courseIcons[course.name] || Monitor;
            const imageUrl =
              courseImages[course.name] || "/images/computer-lab.jpg";

            return (
              <Card
                key={course.id}
                className="group overflow-hidden border-none shadow-lg transition-all duration-300 hover-lift"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                {/* Course Image */}
                <div className="relative h-48 overflow-hidden">
                  <Image
                    src={imageUrl}
                    alt={course.fullName}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-foreground/60 via-foreground/20 to-transparent" />
                  <div className="absolute bottom-4 left-4 flex items-center gap-2">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary text-primary-foreground shadow-lg">
                      <IconComponent className="h-5 w-5" />
                    </div>
                    <Badge className="bg-primary/90 text-primary-foreground">
                      {course.name}
                    </Badge>
                  </div>
                </div>

                <CardContent className="p-6">
                  <h3 className="mb-2 text-lg font-semibold text-foreground line-clamp-1">
                    {course.fullName}
                  </h3>

                  <div className="mb-4 flex items-center gap-2 text-sm text-muted-foreground">
                    <Clock className="h-4 w-4 text-primary" />
                    <span>{course.duration}</span>
                  </div>

                  <p className="mb-4 text-sm text-muted-foreground line-clamp-2">
                    {course.description}
                  </p>

                  <Button
                    variant="link"
                    className="h-auto p-0 text-primary"
                    asChild
                  >
                    <Link
                      href="/courses"
                      className="group/link flex items-center gap-1"
                    >
                      Learn More
                      <ArrowRight className="h-4 w-4 transition-transform group-hover/link:translate-x-1" />
                    </Link>
                  </Button>
                </CardContent>
              </Card>
            );
          })}
        </div>

        <div className="mt-16 text-center">
          <Button size="lg" variant="outline" className="gap-2 px-8" asChild>
            <Link href="/courses">
              View All Courses
              <ArrowRight className="h-5 w-5" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
