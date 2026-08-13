import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check, MapPin } from "lucide-react";
import { cn } from "@/lib/utils";
import { buttonVariants } from "@/components/ui/button";
import Reveal from "@/components/reveal";
import { projects } from "@/lib/data";

export const metadata: Metadata = {
  title: "Projects — Case Studies and Transformations",
  description:
    "Browse recent ShadeCraft projects: motorized pergolas, retractable awning systems, patio covers and full backyard transformations across New Jersey.",
  openGraph: {
    title: "Our Projects | ShadeCraft Outdoor Living",
    description:
      "Real backyard transformations by New Jersey's shade design-build team.",
    images: ["/images/project-1.jpg"],
  },
};

export default function ProjectsPage() {
  return (
    <>
      {/* HERO */}
      <section className="relative overflow-hidden px-4 pb-16 pt-8 sm:px-6">
        <div className="blob -left-24 -top-24 h-80 w-80 bg-accent/50" aria-hidden />
        <div className="blob right-0 top-24 h-96 w-96 bg-primary/40" aria-hidden />
        <div className="relative z-10 mx-auto max-w-6xl">
          <Reveal className="max-w-2xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-white/70 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-primary backdrop-blur">
              <MapPin className="h-3.5 w-3.5" aria-hidden /> Case studies
            </span>
            <h1 className="mt-5 font-display text-4xl font-semibold leading-[1.1] tracking-tight sm:text-5xl">
              Backyards, <span className="text-primary">transformed</span>
            </h1>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-muted-foreground">
              A selection of recent design-build projects — every one surveyed,
              engineered, built and installed by our in-house team.
            </p>
            <div className="mt-8">
              <Link
                href="/contact"
                className={cn(buttonVariants({ size: "lg" }), "btn-gradient rounded-full px-7 text-base")}
              >
                Start Your Project <ArrowRight className="ml-2 h-4 w-4" aria-hidden />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* PROJECTS */}
      <section className="px-4 py-16 sm:px-6">
        <div className="mx-auto grid max-w-6xl gap-8 md:grid-cols-2">
          {projects.map((p, i) => (
            <Reveal key={p.title} delay={i * 0.08}>
              <article className="glass-card h-full overflow-hidden">
                <div className="relative aspect-[16/10] overflow-hidden">
                  <Image
                    src={`/images/${p.image}`}
                    alt={`${p.title} — ${p.tags.join(", ")}`}
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover transition-transform duration-500 hover:scale-105"
                  />
                </div>
                <div className="p-7">
                  <div className="flex flex-wrap items-center gap-2">
                    {p.tags.map((t) => (
                      <span
                        key={t}
                        className="rounded-full bg-accent/10 px-3 py-1 text-xs font-semibold text-accent"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                  <h2 className="mt-4 font-display text-xl font-semibold text-primary">
                    {p.title}
                  </h2>
                  <p className="mt-1 flex items-center gap-1.5 text-sm text-muted-foreground">
                    <MapPin className="h-3.5 w-3.5" aria-hidden /> {p.location}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                    {p.description}
                  </p>
                  <ul className="mt-4 space-y-2 border-t border-border pt-4">
                    {p.results.map((r) => (
                      <li key={r} className="flex items-start gap-2.5 text-sm">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden />
                        {r}
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="px-4 pb-24 pt-10 sm:px-6">
        <Reveal className="mx-auto max-w-6xl">
          <div className="glass flex flex-col items-start justify-between gap-6 rounded-3xl p-10 md:flex-row md:items-center">
            <div>
              <h2 className="font-display text-2xl font-semibold text-primary sm:text-3xl">
                Your backyard could be next
              </h2>
              <p className="mt-2 max-w-lg text-muted-foreground">
                Free on-site surveys, transparent quotes and a 12-year
                workmanship warranty.
              </p>
            </div>
            <Link
              href="/contact"
              className={cn(buttonVariants({ size: "lg" }), "btn-gradient shrink-0 rounded-full px-7 text-base")}
            >
              Get a Free Quote <ArrowRight className="ml-2 h-4 w-4" aria-hidden />
            </Link>
          </div>
        </Reveal>
      </section>
    </>
  );
}
