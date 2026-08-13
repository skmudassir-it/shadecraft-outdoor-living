import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Star, Umbrella } from "lucide-react";
import { cn } from "@/lib/utils";
import { buttonVariants } from "@/components/ui/button";
import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from "@/components/ui/accordion";
import Reveal from "@/components/reveal";
import TestimonialSlider from "@/components/testimonial-slider";
import { features, stats, services, faqs, SITE } from "@/lib/data";

export const metadata: Metadata = {
  title: "Custom Awnings, Pergolas and Patio Covers | Design-Build Company",
  description:
    "ShadeCraft Outdoor Living designs and builds custom awnings, retractable shades, timber pergolas and patio covers. One in-house team from first sketch to final install.",
  openGraph: {
    title: "ShadeCraft Outdoor Living — Design-Build Shade Specialists",
    description:
      "Custom awnings, retractable shades, timber pergolas and patio covers, designed and built by one in-house team.",
    images: ["/images/og.jpg"],
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: "ShadeCraft Outdoor Living",
  description:
    "Awning and pergola design-build company creating beautiful outdoor living spaces — custom awnings, retractable shades, pergolas and patio covers.",
  url: SITE.url,
  telephone: SITE.phone,
  email: SITE.email,
  address: {
    "@type": "PostalAddress",
    streetAddress: "214 Garden Lane",
    addressLocality: "Montclair",
    addressRegion: "NJ",
    postalCode: "07042",
    addressCountry: "US",
  },
  openingHours: "Mo-Sa 08:00-18:00",
  priceRange: "$$",
  image: `${SITE.url}/images/og.jpg`,
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: "4.9",
    reviewCount: "120",
  },
};

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* HERO */}
      <section className="relative overflow-hidden px-4 pb-20 pt-8 sm:px-6">
        <div className="blob -left-24 -top-24 h-80 w-80 bg-accent/50" aria-hidden />
        <div className="blob right-0 top-32 h-96 w-96 bg-primary/40" aria-hidden />
        <div className="relative z-10 mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-2">
          <Reveal>
            <span className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-white/70 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-primary backdrop-blur">
              <Umbrella className="h-3.5 w-3.5" aria-hidden /> Design · Build · Protect
            </span>
            <h1 className="mt-5 font-display text-4xl font-semibold leading-[1.08] tracking-tight text-foreground sm:text-5xl lg:text-[3.4rem]">
              Beautiful shade,{" "}
              <span className="text-primary">expertly built</span> for your
              outdoor living.
            </h1>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-muted-foreground">
              Custom awnings, retractable shades, timber pergolas and patio
              covers — designed, engineered and installed by one in-house
              team, from first sketch to final screw.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                href="/contact"
                className={cn(buttonVariants({ size: "lg" }), "btn-gradient rounded-full px-7 text-base")}
              >
                Get a Free Quote <ArrowRight className="ml-2 h-4 w-4" aria-hidden />
              </Link>
              <Link
                href="/services"
                className={cn(
                  buttonVariants({ size: "lg", variant: "outline" }),
                  "rounded-full border-primary/30 bg-white/70 px-7 text-base text-primary backdrop-blur hover:bg-white/90 hover:text-primary"
                )}
              >
                Explore Services
              </Link>
            </div>
            <div className="mt-8 flex items-center gap-3">
              <div className="flex gap-0.5 text-accent" aria-hidden>
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-current" />
                ))}
              </div>
              <p className="text-sm text-muted-foreground">
                Rated 4.9/5 by 120+ homeowners across New Jersey
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.12}>
            <div className="glass relative rounded-3xl p-2.5 shadow-2xl shadow-primary/20">
              <div className="relative aspect-[4/3] overflow-hidden rounded-2xl">
                <Image
                  src="/images/hero.jpg"
                  alt="A beautiful backyard with an elegant fabric awning and timber pergola at golden hour"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                  priority
                />
              </div>
              <div className="glass absolute -bottom-5 left-6 flex items-center gap-3 rounded-2xl px-4 py-3 shadow-lg">
                <span className="btn-gradient flex h-10 w-10 items-center justify-center rounded-full">
                  <Umbrella className="h-5 w-5 text-white" aria-hidden />
                </span>
                <div>
                  <p className="text-sm font-semibold text-primary">12-Year Warranty</p>
                  <p className="text-xs text-muted-foreground">On every build</p>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* FEATURES */}
      <section className="relative px-4 py-20 sm:px-6">
        <div className="blob -right-32 top-10 h-96 w-96 bg-accent/30" aria-hidden />
        <div className="relative z-10 mx-auto max-w-6xl">
          <Reveal className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">
              Why ShadeCraft
            </p>
            <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight sm:text-4xl">
              One team. Every detail. Zero excuses.
            </h2>
            <p className="mt-4 text-muted-foreground">
              Design, fabrication and installation under one roof means your
              project is never handed off, never delayed, never half-finished.
            </p>
          </Reveal>
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {features.map((f, i) => (
              <Reveal key={f.title} delay={i * 0.08}>
                <div className="glass-card h-full p-7">
                  <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                    <f.icon className="h-6 w-6" aria-hidden />
                  </span>
                  <h3 className="mt-5 font-display text-lg font-semibold text-primary">
                    {f.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {f.text}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* STATS */}
      <section className="px-4 py-10 sm:px-6">
        <Reveal className="mx-auto max-w-6xl">
          <div className="glass grid grid-cols-2 gap-6 rounded-3xl p-8 text-center md:grid-cols-4">
            {stats.map((s) => (
              <div key={s.label}>
                <p className="font-display text-3xl font-semibold text-primary sm:text-4xl">
                  {s.value}
                </p>
                <p className="mt-1 text-sm text-muted-foreground">{s.label}</p>
              </div>
            ))}
          </div>
        </Reveal>
      </section>

      {/* SERVICES */}
      <section className="relative px-4 py-20 sm:px-6">
        <div className="blob -left-32 bottom-0 h-96 w-96 bg-primary/30" aria-hidden />
        <div className="relative z-10 mx-auto max-w-6xl">
          <Reveal className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">
              What we build
            </p>
            <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight sm:text-4xl">
              Shade systems for every corner of your yard
            </h2>
          </Reveal>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((s, i) => (
              <Reveal key={s.slug} delay={i * 0.08}>
                <Link
                  href={`/services/${s.slug}`}
                  className="glass-card group block h-full overflow-hidden"
                >
                  <div className="relative aspect-[16/10] overflow-hidden">
                    <Image
                      src={`/images/${s.image}`}
                      alt={s.title}
                      fill
                      sizes="(max-width: 1024px) 100vw, 33vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="p-6">
                    <h3 className="font-display text-lg font-semibold text-primary">
                      {s.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                      {s.tagline}
                    </p>
                    <p className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-accent">
                      Learn more
                      <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden />
                    </p>
                  </div>
                </Link>
              </Reveal>
            ))}
            <Reveal delay={services.length * 0.08}>
              <Link
                href="/services"
                className="glass-card group flex h-full flex-col items-start justify-center bg-gradient-to-br from-primary/10 to-accent/10 p-7"
              >
                <h3 className="font-display text-xl font-semibold text-primary">
                  Not sure what you need?
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  Book a free on-site survey and we will design the right shade
                  system for your home.
                </p>
                <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-accent">
                  View all services
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden />
                </span>
              </Link>
            </Reveal>
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="px-4 py-20 sm:px-6">
        <div className="mx-auto max-w-6xl">
          <Reveal className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">
              Happy homeowners
            </p>
            <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight sm:text-4xl">
              What our clients say
            </h2>
          </Reveal>
          <Reveal delay={0.1} className="mt-12">
            <TestimonialSlider />
          </Reveal>
        </div>
      </section>

      {/* FAQ */}
      <section className="px-4 py-20 sm:px-6">
        <div className="mx-auto max-w-3xl">
          <Reveal className="text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">
              Good questions
            </p>
            <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight sm:text-4xl">
              Frequently asked questions
            </h2>
          </Reveal>
          <Reveal delay={0.1} className="mt-10">
            <Accordion defaultValue={[faqs[0].q]}>
              {faqs.map((f) => (
                <AccordionItem key={f.q} value={f.q} className="glass mb-3 rounded-2xl px-5">
                  <AccordionTrigger className="text-left font-semibold text-foreground">
                    {f.q}
                  </AccordionTrigger>
                  <AccordionContent className="text-sm leading-relaxed text-muted-foreground">
                    {f.a}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </Reveal>
        </div>
      </section>

      {/* CTA */}
      <section className="px-4 pb-24 pt-6 sm:px-6">
        <Reveal className="mx-auto max-w-6xl">
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-primary via-[#24503f] to-[#1c3f33] px-8 py-14 text-white shadow-2xl shadow-primary/30 sm:px-14">
            <div className="absolute inset-0" aria-hidden>
              <Image
                src="/images/cta.jpg"
                alt=""
                fill
                sizes="100vw"
                className="object-cover opacity-25"
              />
              <div className="blob -right-20 -top-20 h-72 w-72 bg-accent/60" />
            </div>
            <div className="relative z-10">
              <h2 className="max-w-2xl font-display text-3xl font-semibold leading-tight sm:text-4xl">
                Ready to turn your backyard into your favorite room?
              </h2>
              <p className="mt-4 max-w-xl text-white/85">
                Free on-site surveys, transparent quotes and a 12-year
                workmanship warranty. Call {SITE.phone} or request your quote
                online — we reply within one business day.
              </p>
              <div className="mt-8 flex flex-wrap gap-4">
                <Link
                  href="/contact"
                  className={cn(
                    buttonVariants({ size: "lg" }),
                    "rounded-full bg-white px-7 text-base text-primary hover:bg-white/90"
                  )}
                >
                  Get a Free Quote <ArrowRight className="ml-2 h-4 w-4" aria-hidden />
                </Link>
                <Link
                  href={SITE.phoneHref}
                  className={cn(
                    buttonVariants({ size: "lg", variant: "outline" }),
                    "rounded-full border-white/40 bg-white/10 px-7 text-base text-white backdrop-blur hover:bg-white/20 hover:text-white"
                  )}
                >
                  Call {SITE.phone}
                </Link>
              </div>
            </div>
          </div>
        </Reveal>
      </section>
    </>
  );
}
