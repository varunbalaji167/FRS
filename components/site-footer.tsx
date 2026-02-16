import { GraduationCap, Mail, Phone, MapPin } from "lucide-react";
import Link from "next/link";

export function SiteFooter() {
  return (
    <footer className="border-t border-border bg-primary text-primary-foreground">
      <div className="mx-auto max-w-7xl px-4 py-12 lg:px-8">
        <div className="grid gap-8 md:grid-cols-3">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary-foreground/10 border border-primary-foreground/20">
                <GraduationCap className="h-5 w-5 text-primary-foreground" />
              </div>
              <div>
                <p className="font-bold text-sm">
                  Indian Institute of Technology Indore
                </p>
                <p className="text-xs text-primary-foreground/70">
                  Faculty Recruitment Portal
                </p>
              </div>
            </div>
            <p className="text-sm text-primary-foreground/70 leading-relaxed">
              IIT Indore is committed to attracting the brightest minds to join
              our faculty and contribute to cutting-edge research and education.
            </p>
          </div>

          <div>
            <h3 className="font-semibold text-sm mb-4">Quick Links</h3>
            <ul className="space-y-2">
              {[
                { href: "/", label: "Home" },
                { href: "/jobs", label: "Current Openings" },
                { href: "/apply", label: "Apply Now" },
                { href: "/dashboard", label: "Track Application" },
              ].map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-primary-foreground/70 hover:text-primary-foreground transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-sm mb-4">Contact</h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-2 text-sm text-primary-foreground/70">
                <MapPin className="h-4 w-4 mt-0.5 shrink-0" />
                <span>
                  Khandwa Road, Simrol, Indore 453552, Madhya Pradesh, India
                </span>
              </li>
              <li className="flex items-center gap-2 text-sm text-primary-foreground/70">
                <Phone className="h-4 w-4 shrink-0" />
                <span>+91-731-660-3000</span>
              </li>
              <li className="flex items-center gap-2 text-sm text-primary-foreground/70">
                <Mail className="h-4 w-4 shrink-0" />
                <span>recruitment@iiti.ac.in</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 border-t border-primary-foreground/20 pt-6 text-center text-xs text-primary-foreground/50">
          <p>
            &copy; {new Date().getFullYear()} Indian Institute of Technology
            Indore. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
