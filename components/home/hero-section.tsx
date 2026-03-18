"use client";

import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import {
  ArrowRight,
  CheckCircle,
  Play,
  BookOpen,
  Award,
  ShieldCheck,
} from "lucide-react";

export function HeroSection() {
  return (
    <section className="relative min-h-[90vh] overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-blue-900/70 to-purple-900/70"></div>

      <div className="relative px-4 py-12 sm:px-8 lg:px-12 lg:py-20">
        <div className="flex items-center gap-12">
          {/* Content */}
          <div className="space-y-8 text-center sm:text-left animate-slide-up w-full">
            <Badge
              variant="destructive"
              className="w-fit gap-2 px-4 py-2 text-sm font-medium"
            >
              <span className="relative flex h-3 w-3">
                <span className="absolute inline-flex h-full w-full bg-white animate-ping rounded-full bg-primary"></span>
                <span className="relative inline-flex h-3 w-3 bg-white rounded-full bg-primary"></span>
              </span>
              Admissions Open for 2026
            </Badge>

            <div className="space-y-4">
              <h1 className="text-4xl font-extrabold text-center tracking-tight text-white sm:text-5xl lg:text-8xl">
                <span className="">World Computer Institute</span>
              </h1>
              <p className="text-xl font-medium text-cyan-300 text-center sm:text-2xl">
                Professional Computer Training for the Future
              </p>
            </div>

            <p className="hidden sm:block text-sm leading-relaxed text-center text-white">
              Join our institute and gain industry-relevant skills with
              comprehensive computer courses. <br />
              Government recognized certifications.
            </p>

            <div className="flex flex-wrap w-full items-center justify-center mt-12 gap-3">
              <Button
                size="lg"
                className="gap-2 px-8 text-base shadow-lg shadow-primary/25 transition-all hover:shadow-xl hover:shadow-primary/30"
                asChild
              >
                <Link href="/courses">
                  <BookOpen className="h-5 w-5" />
                  View Courses
                </Link>
              </Button>
              <Button size="lg" className="gap-2 px-5 text-base" asChild>
                <Link href="/verify-certificate">
                  <ShieldCheck className="h-5 w-5" />
                  Verify Certificate
                </Link>
              </Button>
              <Button
                size="lg"
                className="gap-2 px-5 text-base"
                asChild
                variant={"outline"}
              >
                <Link href="/admission">
                  Apply for Admission
                  <ArrowRight className="h-5 w-5" />
                </Link>
              </Button>
            </div>
          </div>
        </div>

        {/* Bottom Stats Bar */}
        <div className="mt-16 w-full rounded-2xl p-4 shadow-xl text-center border flex items-center justify-evenly lg:mt-20">
          {[
            { value: "15+", label: "Years Experience", icon: Award },
            { value: "5000+", label: "Students Trained", icon: CheckCircle },
            { value: "6+", label: "Courses Offered", icon: BookOpen },
          ].map((stat) => (
            <div key={stat.label} className="flex items-center gap-4">
              <stat.icon className="hidden sm:block h-8 w-8 text-white" />
              <div>
                <p className="text-xl sm:text-3xl font-bold text-yellow-300">
                  {stat.value}
                </p>
                <p className="text-sm text-yellow-200">{stat.label}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
