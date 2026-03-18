import { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  Target,
  Eye,
  Award,
  Users,
  Calendar,
  BookOpen,
  CheckCircle,
  ArrowRight,
} from "lucide-react";

export const metadata: Metadata = {
  title: "About Us - World Computer Institute",
  description:
    "Learn about World Computer Institute, our mission, vision, and commitment to quality computer education.",
};

const stats = [
  { icon: Calendar, value: "15+", label: "Years of Excellence" },
  { icon: Users, value: "500+", label: "Students Trained" },
  { icon: BookOpen, value: "6+", label: "Courses Offered" },
  { icon: Award, value: "75%", label: "Placement Rate" },
];

const achievements = [
  "Government Recognized Certifications",
  "ISO Certified Training Center",
  "Partnerships with Leading Companies",
  "Industry-Experienced Faculty",
  "75% Placement Assistance",
];

export default function AboutPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative overflow-hidden bg-gradient-to-br from-primary/5 via-background to-accent/5 py-16 lg:py-24">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-primary/10 via-transparent to-transparent" />
          <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-3xl text-center">
              <Badge variant="outline" className="mb-4 px-4 py-2">
                About Us
              </Badge>
              <h1 className="text-balance text-4xl italic font-bold text-purple-900 sm:text-5xl">
                Empowering Students Since 2010
              </h1>
              <p className="mt-6 text-md text-muted-foreground">
                World Computer Institute has been a pioneer in computer
                education, providing quality training to students from all
                backgrounds.
              </p>
            </div>
          </div>
        </section>

        {/* Stats */}
        <section className="border-b border-border py-12">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
              {stats.map((stat) => (
                <div key={stat.label} className="group text-center">
                  <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-primary/10 transition-colors group-hover:bg-primary">
                    <stat.icon className="h-8 w-8 text-primary transition-colors group-hover:text-primary-foreground" />
                  </div>
                  <p className="text-4xl font-bold text-foreground">
                    {stat.value}
                  </p>
                  <p className="text-muted-foreground">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Founder Section */}
        <section className="py-16 lg:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
              {/* Image */}
              <div className="relative">
                <div className="relative overflow-hidden rounded-3xl shadow-2xl">
                  <Image
                    src="/images/founder.png"
                    alt="Mr. Mehfuz Alam - Founder & Properiter"
                    width={500}
                    height={600}
                    className="h-auto w-full object-cover"
                  />
                </div>
                {/* Floating Card */}
                <Card className="absolute -bottom-6 -right-6 border-none shadow-xl lg:right-auto lg:-left-6">
                  <CardContent className="p-6">
                    <div className="flex items-center gap-4">
                      <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-primary text-primary-foreground">
                        <Award className="h-7 w-7" />
                      </div>
                      <div>
                        <p className="text-2xl font-bold text-foreground">
                          15+
                        </p>
                        <p className="text-sm text-muted-foreground">
                          Years in Education
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Content */}
              <div>
                <Badge variant="outline" className="mb-4 px-4 py-2">
                  Meet Our Founder
                </Badge>
                <h2 className="text-3xl font-bold text-foreground sm:text-4xl">
                  Mr. Mehfuz Alam
                </h2>
                <p className="mb-2 text-xl text-primary font-medium">
                  Founder & Properiter
                </p>
                <div className="mb-6 space-y-4 text-muted-foreground">
                  <p>
                    With over 15 years of experience in the education sector,{" "}
                    <b>Mr. Mehfuz Alam</b> founded{" "}
                    <b className="italic text-purple-900">
                      World Computer Institute
                    </b>{" "}
                    with a vision to make quality computer education accessible
                    to everyone.
                  </p>
                  <p>
                    A passionate educator and technology enthusiast, he has
                    trained thousands of students and helped them build
                    successful careers. His dedication to student success and
                    innovative teaching methods have made the institute a
                    leading name in computer education.
                  </p>
                  <p>
                    Under his leadership, the institute has grown from a small
                    training center to a full-fledged educational institution
                    with modern facilities and partnerships.
                  </p>
                </div>
                <Button asChild>
                  <Link href="/contact">
                    Connect with Us
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* Mission & Vision */}
        <section className="bg-gradient-to-b from-secondary/50 to-background py-16 lg:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid gap-8 lg:grid-cols-2">
              <Card className="overflow-hidden border-none shadow-lg">
                <div className="h-2 bg-gradient-to-r from-primary to-primary/50" />
                <CardContent className="p-8">
                  <div className="mb-6 flex items-center gap-4">
                    <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/10">
                      <Target className="h-7 w-7 text-primary" />
                    </div>
                    <h2 className="text-2xl font-bold text-foreground">
                      Our Mission
                    </h2>
                  </div>
                  <p className="text-muted-foreground leading-relaxed">
                    To provide affordable, quality computer education to
                    students from all sections of society. We aim to bridge the
                    digital divide by making technology accessible and
                    understandable to everyone, preparing them for successful
                    careers in the IT industry. We believe that every individual
                    deserves the opportunity to learn and grow in the digital
                    age.
                  </p>
                </CardContent>
              </Card>

              <Card className="overflow-hidden border-none shadow-lg">
                <div className="h-2 bg-gradient-to-r from-accent to-accent/50" />
                <CardContent className="p-8">
                  <div className="mb-6 flex items-center gap-4">
                    <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-accent/20">
                      <Eye className="h-7 w-7 text-accent-foreground" />
                    </div>
                    <h2 className="text-2xl font-bold text-foreground">
                      Our Vision
                    </h2>
                  </div>
                  <p className="text-muted-foreground leading-relaxed">
                    To be the leading computer training institute in the region,
                    recognized for excellence in education and student outcomes.
                    We envision creating a digitally literate society where
                    every individual can leverage technology for personal and
                    professional growth. We strive to be the first choice for
                    quality computer education.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Achievements */}
        <section className="py-16 lg:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
              {/* Content */}
              <div>
                <Badge variant="outline" className="mb-4 px-4 py-2 hidden sm:block">
                  Our Achievements
                </Badge>
                <h2 className="mb-2 text-3xl italic font-bold text-center  sm:text-left text-purple-900 sm:text-4xl">
                  Why Students Choose Us
                </h2>
                <p className="mb-8 text-sm text-center text-muted-foreground">
                  Over the years, we have achieved several milestones that
                  reflect our commitment to quality education and student
                  success.
                </p>
                <ul className="grid gap-4 sm:grid-cols-2">
                  {achievements.map((achievement) => (
                    <li key={achievement} className="flex items-start gap-3">
                      <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary/10">
                        <CheckCircle className="h-4 w-4 text-primary" />
                      </div>
                      <span className="text-muted-foreground">
                        {achievement}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Image */}
              <div className="relative">
                <div className="relative overflow-hidden rounded-3xl shadow-2xl">
                  <Image
                    src="/images/classroom.jpg"
                    alt="Modern classroom at World Computer Institute"
                    width={600}
                    height={450}
                    className="h-auto w-full object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Story */}
        {/* <section className="bg-gradient-to-b from-secondary/50 to-background py-16 lg:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-3xl text-center">
              <Badge variant="outline" className="mb-4 px-4 py-2">
                Our Journey
              </Badge>
              <h2 className="mb-8 text-3xl font-bold text-foreground sm:text-4xl">
                Our Story
              </h2>
            </div>
            <div className="mx-auto max-w-4xl space-y-6 text-muted-foreground text-lg leading-relaxed">
              <p>
                World Computer Institute was established in 2010 with a simple
                goal: to make quality computer education accessible to everyone.
                What started as a small training center with just a few
                computers has grown into a full-fledged institute with modern
                facilities and experienced faculty.
              </p>
              <p>
                Over the years, we have trained hundreds of students in various
                computer courses, from basic computer literacy to advanced
                diploma programs. Our graduates are now working in reputable
                organizations across different sectors, a testament to the
                quality of education we provide.
              </p>
              <p>
                We believe in practical, hands-on learning. Our curriculum is
                designed to meet industry requirements, ensuring that our
                students are job-ready from day one. With flexible timing,
                affordable fees, and dedicated placement support, we make sure
                that nothing stands between you and your career goals.
              </p>
              <p>
                At World Computer Institute, you are not just a student - you
                are part of our family. We are committed to your success and
                will support you every step of the way in your journey towards a
                bright future in IT.
              </p>
            </div>
          </div>
        </section> */}

        {/* CTA */}
        <section className="bg-primary py-16 text-primary-foreground">
          <div className="mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
            <h2 className="text-balance text-3xl font-bold sm:text-4xl">
              Ready to Join Our Family?
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-primary-foreground/80">
              Take the first step towards your dream career. Apply now and
              become part of our growing community of successful IT
              professionals.
            </p>
            <div className="mt-8 flex flex-col justify-center gap-4 sm:flex-row">
              <Button size="lg" variant="outline" asChild>
                <Link href="/admission">Apply for Admission</Link>
              </Button>
              <Button
                size="lg"
                className="border-primary-foreground/30 border text-primary-foreground hover:bg-primary-foreground/10"
                asChild
              >
                <Link href="/contact">Contact Us</Link>
              </Button>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
