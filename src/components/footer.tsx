import Link from "next/link";
import { Umbrella, MapPin, Phone, Mail } from "lucide-react";
import { SITE, services } from "@/lib/data";

const companyLinks = [
  { href: "/about", label: "About Us" },
  { href: "/projects", label: "Projects" },
  { href: "/pricing", label: "Pricing" },
  { href: "/contact", label: "Contact" },
];

export default function Footer() {
  return (
    <footer className="px-3 pb-3 pt-16 sm:px-6">
      <div className="glass mx-auto max-w-6xl rounded-3xl px-6 py-12 sm:px-10">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <Link href="/" className="flex items-center gap-2.5">
              <span className="btn-gradient flex h-10 w-10 items-center justify-center rounded-full">
                <Umbrella className="h-5 w-5 text-white" aria-hidden />
              </span>
              <span className="font-display text-xl font-semibold text-primary">
                ShadeCraft
              </span>
            </Link>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted-foreground">
              Award-winning awning and pergola design-build company crafting
              beautiful outdoor living spaces across northern New Jersey.
            </p>
            <div className="mt-5 flex gap-2">
              {[
                { icon: "fa-brands fa-instagram", label: "Instagram" },
                { icon: "fa-brands fa-facebook-f", label: "Facebook" },
                { icon: "fa-brands fa-x-twitter", label: "X (Twitter)" },
              ].map(({ icon, label }) => (
                <a
                  key={label}
                  href="#"
                  aria-label={label}
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-border bg-white/60 text-muted-foreground transition-colors hover:border-accent/50 hover:text-accent"
                >
                  <i className={`${icon} text-lg`} aria-hidden />
                </a>
              ))}
            </div>
          </div>

          <nav aria-label="Services">
            <h3 className="font-display text-sm font-semibold uppercase tracking-wider text-primary">
              Services
            </h3>
            <ul className="mt-4 space-y-2.5">
              {services.map((s) => (
                <li key={s.slug}>
                  <Link
                    href={`/services/${s.slug}`}
                    className="text-sm text-muted-foreground transition-colors hover:text-primary"
                  >
                    {s.title}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Company">
            <h3 className="font-display text-sm font-semibold uppercase tracking-wider text-primary">
              Company
            </h3>
            <ul className="mt-4 space-y-2.5">
              {companyLinks.map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    className="text-sm text-muted-foreground transition-colors hover:text-primary"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h3 className="font-display text-sm font-semibold uppercase tracking-wider text-primary">
              Get in Touch
            </h3>
            <ul className="mt-4 space-y-3.5 text-sm text-muted-foreground">
              <li className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden />
                {SITE.address}
              </li>
              <li>
                <a
                  href={SITE.phoneHref}
                  className="flex items-center gap-3 transition-colors hover:text-primary"
                >
                  <Phone className="h-4 w-4 shrink-0 text-accent" aria-hidden />
                  {SITE.phone}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${SITE.email}`}
                  className="flex items-center gap-3 transition-colors hover:text-primary"
                >
                  <Mail className="h-4 w-4 shrink-0 text-accent" aria-hidden />
                  {SITE.email}
                </a>
              </li>
            </ul>
            <p className="mt-4 text-xs text-muted-foreground/80">{SITE.hours}</p>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-border pt-6 text-xs text-muted-foreground sm:flex-row">
          <p>
            © {new Date().getFullYear()} ShadeCraft Outdoor Living. All rights
            reserved.
          </p>
          <p>Designed and built with care in New Jersey.</p>
        </div>
      </div>
    </footer>
  );
}
