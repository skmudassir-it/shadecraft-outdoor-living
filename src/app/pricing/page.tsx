import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check, PencilRuler, Hammer, BadgeCheck } from "lucide-react";
import { cn } from "@/lib/utils";
import { buttonVariants } from "@/components/ui/button";
import Reveal from "@/components/reveal";
import { tiers } from "@/lib/data";

export const metadata: Metadata = {
  title: "Pricing — Transparent Quotes and Packages",
  description:
    "Transparent pricing for custom awnings, pergolas and patio covers. Design consultations from $350, signature builds from $12,900 and full shade systems from $24,500.",
  openGraph: {
    title: "Pricing | ShadeCraft Outdoor Living",
    description:
      "Clear packages and honest pricing for outdoor shade design-build.",
    images: ["/images/og.jpg"],
  },
};

const steps = [
  {
    icon: PencilRuler,
    title: "1 · Free Survey",
    text: "We visit your home, measure, study the light and listen to how you want to live outdoors.",
  },
  {
    icon: Hammer,
    title: "2 · Design and Quote",
    text: "You receive a 3D design, material samples and one transparent, itemized quote.",
  },
  {
    icon: BadgeCheck,
    title: "3 · We Build It",
    text: "Our in-house crew fabricates and installs, then hands over a clean site and a 12-year warranty.",
  },
];

export default function PricingPage() {
  return (
    <>
      {/* HERO */}
      <section className="relative overflow-hidden px-4 pb-16 pt-8 sm:px-6">
        <div className="blob -left-24 -top-24 h-80 w-80 bg-accent/50" aria-hidden />
        <div className="blob right-0 top-24 h-96 w-96 bg-primary/40" aria-hidden />
        <div className="relative z-10 mx-auto max-w-6xl">
          <Reveal className="mx-auto max-w-2xl text-center">
            <span className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-white/70 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-primary backdrop-blur">
              Transparent pricing
            </span>
            <h1 className="mt-5 font-display text-4xl font-semibold leading-[1.1] tracking-tight sm:text-5xl">
              Honest pricing, <span className="text-primary">no surprises</span>
            </h1>
            <p className="mt-5 text-lg leading-relaxed text-muted-foreground">
              Every project is quoted after a free on-site survey. The numbers
              below are real starting points — your quote is itemized line by
              line, and the consultation fee is credited toward your build.
            </p>
          </Reveal>
        </div>
      </section>

      {/* TIERS */}
      <section className="px-4 py-12 sm:px-6">
        <div className="mx-auto grid max-w-6xl gap-6 lg:grid-cols-3">
          {tiers.map((t, i) => (
            <Reveal key={t.name} delay={i * 0.08}>
              <div
                className={cn(
                  "glass-card relative flex h-full flex-col p-8",
                  t.popular && "border-accent/60 shadow-xl shadow-accent/20"
                )}
              >
                {t.popular && (
                  <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 rounded-full bg-gradient-to-r from-accent to-[#e8a06b] px-4 py-1 text-xs font-bold uppercase tracking-wider text-white shadow-lg">
                    Most popular
                  </span>
                )}
                <h2 className="font-display text-xl font-semibold text-primary">
                  {t.name}
                </h2>
                <p className="mt-4 font-display text-4xl font-semibold tracking-tight text-foreground">
                  {t.price}
                </p>
                <p className="mt-1 text-sm text-muted-foreground">{t.priceNote}</p>
                <ul className="mt-6 flex-1 space-y-3 border-t border-border pt-6">
                  {t.features.map((f) => (
                    <li key={f} className="flex items-start gap-3 text-sm leading-relaxed">
                      <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-primary/10">
                        <Check className="h-3 w-3 text-primary" aria-hidden />
                      </span>
                      {f}
                    </li>
                  ))}
                </ul>
                <Link
                  href="/contact"
                  className={cn(
                    buttonVariants({ size: "lg" }),
                    "mt-8 w-full rounded-full",
                    t.popular
                      ? "btn-gradient"
                      : "border border-primary/30 bg-white/70 text-primary backdrop-blur hover:bg-white/90 hover:text-primary"
                  )}
                >
                  Get This Package
                </Link>
              </div>
            </Reveal>
          ))}
        </div>
        <Reveal delay={0.2} className="mx-auto mt-10 max-w-3xl">
          <p className="text-center text-sm text-muted-foreground">
            Financing available through our partners — ask about 0% APR for 12
            months on approved builds. Every quote is fixed in writing before
            we start.
          </p>
        </Reveal>
      </section>

      {/* STEPS */}
      <section className="px-4 py-16 sm:px-6">
        <div className="mx-auto max-w-6xl">
          <Reveal className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">
              How it works
            </p>
            <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight sm:text-4xl">
              Three steps to your new outdoor room
            </h2>
          </Reveal>
          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {steps.map((s, i) => (
              <Reveal key={s.title} delay={i * 0.08}>
                <div className="glass-card h-full p-7">
                  <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                    <s.icon className="h-6 w-6" aria-hidden />
                  </span>
                  <h3 className="mt-5 font-display text-lg font-semibold text-primary">
                    {s.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {s.text}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
          <Reveal delay={0.2} className="mt-12 text-center">
            <Link
              href="/contact"
              className={cn(buttonVariants({ size: "lg" }), "btn-gradient rounded-full px-8 text-base")}
            >
              Book Your Free Survey <ArrowRight className="ml-2 h-4 w-4" aria-hidden />
            </Link>
          </Reveal>
        </div>
      </section>

      {/* CTA IMAGE BAND */}
      <section className="px-4 pb-24 pt-6 sm:px-6">
        <Reveal className="mx-auto max-w-6xl">
          <div className="glass relative overflow-hidden rounded-3xl p-2.5">
            <div className="relative aspect-[21/9] overflow-hidden rounded-2xl">
              <Image
                src="/images/project-1.jpg"
                alt="A completed motorized pergola project at dusk"
                fill
                sizes="100vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-primary/80 to-transparent" aria-hidden />
              <div className="absolute inset-y-0 left-0 flex flex-col justify-center p-8 sm:p-12">
                <h2 className="max-w-md font-display text-2xl font-semibold text-white sm:text-3xl">
                  See it done before you sign
                </h2>
                <p className="mt-2 max-w-sm text-sm text-white/85">
                  Browse our case studies or visit a completed project near
                  you.
                </p>
                <Link
                  href="/projects"
                  className={cn(
                    buttonVariants({ size: "lg" }),
                    "mt-6 w-fit rounded-full bg-white px-6 text-sm text-primary hover:bg-white/90"
                  )}
                >
                  View Projects
                </Link>
              </div>
            </div>
          </div>
        </Reveal>
      </section>
    </>
  );
}
