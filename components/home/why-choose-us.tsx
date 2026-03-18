"use client";

import Image from "next/image";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import {
  Award,
  Users,
  Monitor,
  Briefcase,
  Clock,
  ShieldCheck,
} from "lucide-react";

const features = [
  {
    icon: Award,
    title: "Certified Courses",
    description:
      "Government recognized and industry-certified courses for your career growth.",
    color: "bg-primary/10 text-primary",
  },
  {
    icon: Users,
    title: "Expert Faculty",
    description:
      "Learn from experienced professionals with years of industry experience.",
    color: "bg-secondary/10 text-secondary",
  },
  {
    icon: Monitor,
    title: "Modern Labs",
    description:
      "Practice on latest computers with high-speed internet connectivity.",
    color: "bg-[var(--support-accent)/10] text-[var(--support-accent)]",
  },
  {
    icon: Briefcase,
    title: "Placement Support",
    description: "100% placement assistance with tie-ups to leading companies.",
    color: "bg-accent/10 text-accent",
  },
  {
    icon: Clock,
    title: "Flexible Timing",
    description:
      "Morning, afternoon, and evening batches to suit your schedule.",
    color: "bg-secondary/10 text-secondary",
  },
  {
    icon: ShieldCheck,
    title: "Affordable Fees",
    description:
      "Quality education at reasonable fees with easy installment options.",
    color: "bg-primary/10 text-primary",
  },
];

export function WhyChooseUs() {
  return (
    <section className="relative overflow-hidden py-20 lg:py-28">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-background to-accent/5" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          {/* Image Side */}
          <div className="relative order-2 lg:order-1">
            <div className="relative">
              {/* Main Image */}
              <div className="relative overflow-hidden rounded-3xl shadow-2xl">
                <Image
                  src="/images/certificate-ceremony.jpeg"
                  alt="Modern classroom at World Computer Institute"
                  width={600}
                  height={450}
                  className="h-auto w-full object-cover"
                />
              </div>

              {/* Floating Card */}
              <Card className="absolute -bottom-6 -right-6 border-none shadow-xl sm:right-auto sm:-left-6">
                <CardContent className="flex items-center gap-4 p-4">
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-primary text-primary-foreground">
                    <Award className="h-7 w-7" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-foreground">15+</p>
                    <p className="text-sm text-muted-foreground">
                      Years of Excellence
                    </p>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>

          {/* Content Side */}
          <div className="order-1 lg:order-2">
            <Badge variant="outline" className="mb-4 px-4 py-2 text-center sm:text-left">
              Why Choose Us
            </Badge>
            <h2 className="mb-6 text-balance text-center sm:text-left italic text-3xl font-bold text-purple-900 sm:text-4xl lg:text-5xl">
              What Makes Us Different
            </h2>
            <p className="mb-10 text-md text-muted-foreground">
              We are committed to providing quality education that prepares
              students for real-world challenges in the IT industry.
            </p>

            <div className="grid gap-6 sm:grid-cols-2">
              {features.map((feature, index) => (
                <div
                  key={feature.title}
                  className="group flex gap-4 rounded-xl p-4 transition-colors hover:bg-secondary/50"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <div
                    className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl ${feature.color} transition-transform group-hover:scale-110`}
                  >
                    <feature.icon className="h-6 w-6" />
                  </div>
                  <div>
                    <h3 className="mb-1 font-semibold text-foreground">
                      {feature.title}
                    </h3>
                    <p className="text-sm text-muted-foreground">
                      {feature.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
