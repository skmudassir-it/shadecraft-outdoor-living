import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Umbrella } from "lucide-react";
import { cn } from "@/lib/utils";
import { buttonVariants } from "@/components/ui/button";
import Reveal from "@/components/reveal";
import { services } from "@/lib/data";

export const metadata: Metadata = {
  title: "Services — Awnings, Pergolas and Patio Covers",
  description:
    "Explore our full range of outdoor shade services: custom awnings, retractable awnings, pergola design and build, patio covers, motorized shade systems, outdoor curtains and fabric replacement.",
  openGraph: {
    title: "Our Services | ShadeCraft Outdoor Living",
    description:
      "Custom awnings, retractable shades, pergolas, patio covers and more — designed and built in-house.",
    images: ["/images/services.jpg"],
  },
};

export default function ServicesPage() {
  return (
    <>
      {/* HERO */}
      <section className="relative overflow-hidden px-4 pb-16 pt-8 sm:px-6">
        <div className="blob -left-24 -top-24 h-80 w-80 bg-accent/50" aria-hidden />
        <div className="blob right-0 top-24 h-96 w-96 bg-primary/40" aria-hidden />
        <div className="relative z-10 mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-2">
          <Reveal>
            <span className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-white/70 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-primary backdrop-blur">
              <Umbrella className="h-3.5 w-3.5" aria-hidden /> Our services
            </span>
            <h1 className="mt-5 font-display text-4xl font-semibold leading-[1.1] tracking-tight sm:text-5xl">
              Shade systems,{" "}
              <span className="text-primary">designed and built</span> in-house
            </h1>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-muted-foreground">
              Seven specialty services, one accountable team. Every project is
              surveyed, engineered, fabricated and installed by ShadeCraft
              craftspeople — never subcontracted.
            </p>
            <div className="mt-8">
              <Link
                href="/contact"
                className={cn(buttonVariants({ size: "lg" }), "btn-gradient rounded-full px-7 text-base")}
              >
                Book a Free Survey <ArrowRight className="ml-2 h-4 w-4" aria-hidden />
              </Link>
            </div>
          </Reveal>
          <Reveal delay={0.12}>
            <div className="glass relative rounded-3xl p-2.5 shadow-2xl shadow-primary/20">
              <div className="relative aspect-[4/3] overflow-hidden rounded-2xl">
                <Image
                  src="/images/services.jpg"
                  alt="A backyard featuring awnings, a pergola and a patio cover together"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                  priority
                />
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* SERVICES GRID */}
      <section className="px-4 py-16 sm:px-6">
        <div className="mx-auto grid max-w-6xl gap-6 sm:grid-cols-2 lg:grid-cols-3">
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
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-primary">
                    <s.icon className="h-5 w-5" aria-hidden />
                  </span>
                  <h2 className="mt-4 font-display text-lg font-semibold text-primary">
                    {s.title}
                  </h2>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                    {s.hero}
                  </p>
                  <p className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-accent">
                    Learn more
                    <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden />
                  </p>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="px-4 pb-24 pt-10 sm:px-6">
        <Reveal className="mx-auto max-w-6xl">
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-primary via-[#24503f] to-[#1c3f33] px-8 py-12 text-white shadow-2xl shadow-primary/30 sm:px-14">
            <div className="absolute inset-0" aria-hidden>
              <Image
                src="/images/cta.jpg"
                alt=""
                fill
                sizes="100vw"
                className="object-cover opacity-20"
              />
            </div>
            <div className="relative z-10 flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
              <div>
                <h2 className="max-w-xl font-display text-2xl font-semibold sm:text-3xl">
                  Not sure which service fits your home?
                </h2>
                <p className="mt-3 max-w-lg text-white/85">
                  Tell us about your space and we will recommend the right
                  system — no obligation, no pressure.
                </p>
              </div>
              <Link
                href="/contact"
                className={cn(
                  buttonVariants({ size: "lg" }),
                  "shrink-0 rounded-full bg-white px-7 text-base text-primary hover:bg-white/90"
                )}
              >
                Talk to a Designer <ArrowRight className="ml-2 h-4 w-4" aria-hidden />
              </Link>
            </div>
          </div>
        </Reveal>
      </section>
    </>
  );
}
