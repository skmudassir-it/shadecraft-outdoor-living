import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, HandHeart, Leaf, Ruler, Users } from "lucide-react";
import { cn } from "@/lib/utils";
import { buttonVariants } from "@/components/ui/button";
import Reveal from "@/components/reveal";
import { stats, SITE } from "@/lib/data";

export const metadata: Metadata = {
  title: "About Us — Our Story and Craft",
  description:
    "ShadeCraft Outdoor Living is a New Jersey design-build company with 18+ years of experience crafting custom awnings, pergolas and patio covers.",
  openGraph: {
    title: "About Us | ShadeCraft Outdoor Living",
    description:
      "The story, values and craft behind New Jersey's favorite shade design-build team.",
    images: ["/images/about.jpg"],
  },
};

const values = [
  {
    icon: Ruler,
    title: "Precision",
    text: "Every measurement is taken twice, every joint fitted by hand. We build like the house is our own.",
  },
  {
    icon: HandHeart,
    title: "Hospitality",
    text: "We treat your home with respect — tarps down, boots off, site spotless at the end of every day.",
  },
  {
    icon: Leaf,
    title: "Sustainability",
    text: "Responsibly sourced timber, recyclable aluminum and fabrics chosen to last a decade or more.",
  },
  {
    icon: Users,
    title: "Accountability",
    text: "One team from survey to sign-off. When you call, you reach the people who built your project.",
  },
];

export default function AboutPage() {
  return (
    <>
      {/* HERO */}
      <section className="relative overflow-hidden px-4 pb-16 pt-8 sm:px-6">
        <div className="blob -left-24 -top-24 h-80 w-80 bg-accent/50" aria-hidden />
        <div className="blob right-0 top-24 h-96 w-96 bg-primary/40" aria-hidden />
        <div className="relative z-10 mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-2">
          <Reveal>
            <span className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-white/70 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-primary backdrop-blur">
              <Users className="h-3.5 w-3.5" aria-hidden /> About ShadeCraft
            </span>
            <h1 className="mt-5 font-display text-4xl font-semibold leading-[1.1] tracking-tight sm:text-5xl">
              We build the rooms{" "}
              <span className="text-primary">your house forgot</span>
            </h1>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-muted-foreground">
              Founded in 2008 by two master carpenters who were tired of
              watching beautiful backyards go unused, ShadeCraft has grown into
              New Jersey&apos;s most trusted awning and pergola design-build
              studio.
            </p>
            <div className="mt-8">
              <Link
                href="/contact"
                className={cn(buttonVariants({ size: "lg" }), "btn-gradient rounded-full px-7 text-base")}
              >
                Meet the Team <ArrowRight className="ml-2 h-4 w-4" aria-hidden />
              </Link>
            </div>
          </Reveal>
          <Reveal delay={0.12}>
            <div className="glass relative rounded-3xl p-2.5 shadow-2xl shadow-primary/20">
              <div className="relative aspect-[4/3] overflow-hidden rounded-2xl">
                <Image
                  src="/images/about.jpg"
                  alt="The ShadeCraft design-build team reviewing plans beside a timber pergola"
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

      {/* STORY */}
      <section className="px-4 py-16 sm:px-6">
        <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-2">
          <Reveal>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">
              Our story
            </p>
            <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight">
              From a two-man crew to a full design-build studio
            </h2>
            <div className="mt-5 space-y-4 text-base leading-relaxed text-muted-foreground">
              <p>
                ShadeCraft started in a single garage in Montclair with a
                table saw, a ladder and a simple promise: the people who design
                your shade system are the people who build it. Eighteen years
                and 850+ projects later, that promise still holds.
              </p>
              <p>
                Today our studio includes architectural designers, structural
                engineers, fabricators and installers — but no subcontractors
                and no hand-offs. When you work with us, the craftspeople at
                your survey are the ones at your install.
              </p>
              <p>
                It is why our referral rate is over 70 percent, why our
                reviews average 4.9 stars, and why we can back every build
                with a 12-year workmanship warranty.
              </p>
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="glass grid grid-cols-2 gap-6 rounded-3xl p-8 text-center">
              {stats.map((s) => (
                <div key={s.label}>
                  <p className="font-display text-3xl font-semibold text-primary">
                    {s.value}
                  </p>
                  <p className="mt-1 text-sm text-muted-foreground">{s.label}</p>
                </div>
              ))}
            </div>
            <div className="glass mt-5 rounded-3xl p-8">
              <p className="font-display text-xl font-semibold text-primary">
                Service area
              </p>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                Serving Montclair, Maplewood, Summit, Short Hills, Princeton,
                Bay Head and all of northern and central New Jersey. Based at{" "}
                {SITE.address}.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* VALUES */}
      <section className="px-4 py-16 sm:px-6">
        <div className="mx-auto max-w-6xl">
          <Reveal className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">
              What we stand for
            </p>
            <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight sm:text-4xl">
              Four values on every jobsite
            </h2>
          </Reveal>
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((v, i) => (
              <Reveal key={v.title} delay={i * 0.08}>
                <div className="glass-card h-full p-7">
                  <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-accent/10 text-accent">
                    <v.icon className="h-6 w-6" aria-hidden />
                  </span>
                  <h3 className="mt-5 font-display text-lg font-semibold text-primary">
                    {v.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {v.text}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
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
                  Come see the craft for yourself
                </h2>
                <p className="mt-3 max-w-lg text-white/85">
                  Book a free survey and meet the team who will design and
                  build your project.
                </p>
              </div>
              <Link
                href="/contact"
                className={cn(
                  buttonVariants({ size: "lg" }),
                  "shrink-0 rounded-full bg-white px-7 text-base text-primary hover:bg-white/90"
                )}
              >
                Get Started <ArrowRight className="ml-2 h-4 w-4" aria-hidden />
              </Link>
            </div>
          </div>
        </Reveal>
      </section>
    </>
  );
}
