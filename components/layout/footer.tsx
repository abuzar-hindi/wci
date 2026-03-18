import Link from "next/link";
import {
  GraduationCap,
  MapPin,
  Phone,
  Mail,
  Clock,
  Facebook,
  Instagram,
  Youtube,
  Linkedin,
} from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-blue-900 text-background">
      {/* Main Footer */}
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div className="space-y-6">
            <Link href="/" className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary shadow-lg">
                <GraduationCap className="h-7 w-7 text-primary-foreground" />
              </div>
              <div>
                <p className="text-xl text-white font-bold">World Computer</p>
                <p className="text-sm text-white">Institute</p>
              </div>
            </Link>
            <p className="text-sm leading-relaxed">
              Empowering students with quality computer education since 2010.
              Your gateway to a successful career in IT.
            </p>
            {/* Social Links */}
            <div className="flex gap-3">
              {[
                { icon: Facebook, href: "#", label: "Facebook" },
                { icon: Instagram, href: "#", label: "Instagram" },
                { icon: Youtube, href: "#", label: "YouTube" },
                { icon: Linkedin, href: "#", label: "LinkedIn" },
              ].map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  className="flex h-10 w-10 items-center justify-center rounded-lg bg-background/10 text-white transition-colors hover:bg-secondary hover:text-secondary-foreground"
                  aria-label={social.label}
                >
                  <social.icon className="h-5 w-5" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="mb-6 text-lg font-semibold">Quick Links</h3>
            <ul className="space-y-3">
              {[
                { href: "/about", label: "About Us" },
                { href: "/courses", label: "Our Courses" },
                { href: "/gallery", label: "Gallery" },
                { href: "/admission", label: "Admission" },
                { href: "/verify-certificate", label: "Verify Certificate" },
                { href: "/contact", label: "Contact Us" },
              ].map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-white transition-colors hover:text-background/70"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Courses */}
          <div>
            <h3 className="mb-6 text-lg font-semibold">Popular Courses</h3>
            <ul className="space-y-3">
              {[
                "ADCA - Advanced Diploma",
                "DCA - Diploma in Computer",
                "Tally with GST",
                "CCC Certification",
                "MS Office",
                "Basic Computer",
              ].map((course) => (
                <li key={course}>
                  <Link
                    href="/courses"
                    className="text-white transition-colors hover:text-background/70"
                  >
                    {course}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="mb-6 text-lg font-semibold">Contact Us</h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-background/10">
                  <MapPin className="h-5 w-5 text-white" />
                </div>
                <div className="text-white">
                  <p>Gudri Bazar, near Chowk, Faizabad</p>
                  <p>Ayodhya - 224001</p>
                </div>
              </li>
              <li className="flex items-center gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-background/10">
                  <Phone className="h-5 w-5 text-white" />
                </div>
                <a
                  href="tel:+919876543210"
                  className="text-white transition-colors hover:text-background/70"
                >
                  +91 72757 64091
                </a>
              </li>
              {/* <li className="flex items-center gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-background/10">
                  <Mail className="h-5 w-5 text-white" />
                </div>
                <a
                  href="mailto:info@worldcomputer.in"
                  className="text-white transition-colors hover:text-background/70"
                >
                  info@worldcomputer.in
                </a>
              </li> */}
              <li className="flex items-center gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-background/10">
                  <Clock className="h-5 w-5 text-white" />
                </div>
                <span className="text-white">
                  Mon - Sat: 9:00 AM - 7:00 PM
                </span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-background/10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-4 py-6 sm:flex-row sm:px-6 lg:px-8">
          <p className="text-sm text-background/60">
            © {new Date().getFullYear()} World Computer Institute. All rights
            reserved.
          </p>
          <div className="flex gap-6 text-sm text-background/60">
            <Link href="#" className="hover:text-secondary">
              Privacy Policy
            </Link>
            <Link href="#" className="hover:text-secondary">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
