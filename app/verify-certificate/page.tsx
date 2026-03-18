"use client";

import { useState } from "react";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Search,
  Loader2,
  CheckCircle,
  XCircle,
  Download,
  GraduationCap,
  Calendar,
  Award,
} from "lucide-react";
import { toast } from "sonner";

interface CertificateResult {
  studentName: string;
  maskedAadhaar: string;
  courseName: string;
  completionDate: string;
  certificateFileURL: string;
}

export default function VerifyCertificatePage() {
  const [isSearching, setIsSearching] = useState(false);
  const [searchResult, setSearchResult] = useState<{
    found: boolean;
    certificate?: CertificateResult;
    message?: string;
  } | null>(null);

  async function handleSearch(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setIsSearching(true);
    setSearchResult(null);

    const formData = new FormData(e.currentTarget);
    const data = {
      studentName: formData.get("studentName") as string,
      aadhaarNumber: formData.get("aadhaarNumber") as string,
    };

    try {
      const response = await fetch("/api/certificates/verify", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error || "Failed to verify");
      }

      setSearchResult(result);
    } catch (error) {
      toast.error("Failed to verify certificate. Please try again.");
      console.error(error);
    } finally {
      setIsSearching(false);
    }
  }

  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1">
        {/* Hero Section */}
        <section className="bg-gradient-to-b from-primary/5 to-background py-16 lg:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-3xl text-center">
              <Badge variant="outline" className="mb-4">
                Certificate Verification
              </Badge>
              <h1 className="text-balance text-4xl font-bold italic text-purple-900 sm:text-5xl">
                Verify Your Certificate
              </h1>
              <p className="mt-6 text-md text-muted-foreground">
                Enter your details below to verify the authenticity of your
                World Computer Institute certificate.
              </p>
            </div>
          </div>
        </section>

        {/* Search Section */}
        <section className="py-16 lg:py-24">
          <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
            {/* Search Form */}
            <Card className="mb-8">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Search className="h-5 w-5" />
                  Search Certificate
                </CardTitle>
                <CardDescription>
                  Enter your full name and Aadhaar number as registered during
                  the course.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSearch} className="space-y-6">
                  <div className="space-y-2">
                    <Label htmlFor="studentName">Student Name *</Label>
                    <Input
                      id="studentName"
                      name="studentName"
                      placeholder="Enter your full name"
                      required
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="aadhaarNumber">Aadhaar Number *</Label>
                    <Input
                      id="aadhaarNumber"
                      name="aadhaarNumber"
                      placeholder="Enter your 12-digit Aadhaar number"
                      maxLength={12}
                      required
                    />
                    <p className="text-xs text-muted-foreground">
                      Your Aadhaar number is used for verification only and is
                      kept confidential.
                    </p>
                  </div>

                  <Button
                    type="submit"
                    className="w-full"
                    disabled={isSearching}
                  >
                    {isSearching ? (
                      <>
                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                        Searching...
                      </>
                    ) : (
                      <>
                        <Search className="mr-2 h-4 w-4" />
                        Verify Certificate
                      </>
                    )}
                  </Button>
                </form>
              </CardContent>
            </Card>

            {/* Search Result */}
            {searchResult && (
              <Card
                className={
                  searchResult.found ? "border-green-500" : "border-destructive"
                }
              >
                <CardContent className="pt-6">
                  {searchResult.found && searchResult.certificate ? (
                    <div className="space-y-6">
                      <div className="flex items-center gap-3 text-green-600">
                        <CheckCircle className="h-6 w-6" />
                        <span className="text-lg font-medium">
                          Certificate Verified
                        </span>
                      </div>

                      <div className="rounded-lg bg-secondary/50 p-6">
                        <div className="mb-6 flex justify-center">
                          <div className="flex h-20 w-20 items-center justify-center rounded-full bg-primary/10">
                            <GraduationCap className="h-10 w-10 text-primary" />
                          </div>
                        </div>

                        <div className="space-y-4 text-center">
                          <h3 className="text-2xl font-bold text-foreground">
                            {searchResult.certificate.studentName}
                          </h3>

                          <div className="flex items-center justify-center gap-2 text-muted-foreground">
                            <Award className="h-4 w-4" />
                            <span>{searchResult.certificate.courseName}</span>
                          </div>

                          <div className="flex items-center justify-center gap-2 text-muted-foreground">
                            <Calendar className="h-4 w-4" />
                            <span>
                              Completed on{" "}
                              {new Date(
                                searchResult.certificate.completionDate,
                              ).toLocaleDateString("en-IN", {
                                year: "numeric",
                                month: "long",
                                day: "numeric",
                              })}
                            </span>
                          </div>

                          <p className="text-sm text-muted-foreground">
                            Aadhaar: {searchResult.certificate.maskedAadhaar}
                          </p>
                        </div>
                      </div>

                      <Button asChild className="w-full">
                        <a
                          href={searchResult.certificate.certificateFileURL}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          <Download className="mr-2 h-4 w-4" />
                          Download Certificate
                        </a>
                      </Button>
                    </div>
                  ) : (
                    <div className="flex flex-col items-center py-8 text-center">
                      <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-destructive/10">
                        <XCircle className="h-8 w-8 text-destructive" />
                      </div>
                      <h3 className="mb-2 text-xl font-semibold text-foreground">
                        Certificate Not Found
                      </h3>
                      <p className="text-muted-foreground">
                        {searchResult.message ||
                          "No certificate found matching the provided details."}
                      </p>
                      <p className="mt-4 text-sm text-muted-foreground">
                        Please check your name and Aadhaar number and try again.
                        If the issue persists, contact the institute.
                      </p>
                    </div>
                  )}
                </CardContent>
              </Card>
            )}

            {/* Info */}
            <div className="mt-8 rounded-lg bg-secondary/30 p-6">
              <h3 className="mb-4 font-semibold text-foreground">
                Important Notes:
              </h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>
                  • Enter your name exactly as it appears on your certificate.
                </li>
                <li>
                  • Enter your complete 12-digit Aadhaar number without spaces.
                </li>
                <li>
                  • Only certificates issued by World Computer Institute can be
                  verified here.
                </li>
                <li>
                  • For any issues, call us on <b>+91 72757 64091</b>
                </li>
              </ul>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
