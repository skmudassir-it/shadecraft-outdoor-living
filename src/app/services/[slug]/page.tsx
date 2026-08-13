import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, ArrowUpRight, Check, Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";
import { buttonVariants } from "@/components/ui/button";
import Reveal from "@/components/reveal";
import { services, SITE } from "@/lib/data";

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = services.find((s) => s.slug === slug);
  if (!service) return { title: "Service Not Found" };
  return {
    title: service.title,
    description: service.hero,
    openGraph: {
      title: `${service.title} | ShadeCraft Outdoor Living`,
      description: service.hero,
      images: [`/images/${service.image}`],
    },
  };
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = services.find((s) => s.slug === slug);
  if (!service) notFound();

  const others = services.filter((s) => s.slug !== slug);

  return (
    <>
      {/* HERO */}
      <section className="relative overflow-hidden px-4 pb-16 pt-8 sm:px-6">
        <div className="blob -left-24 -top-24 h-80 w-80 bg-accent/50" aria-hidden />
        <div className="blob right-0 top-24 h-96 w-96 bg-primary/40" aria-hidden />
        <div className="relative z-10 mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-2">
          <Reveal>
            <span className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-white/70 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-primary backdrop-blur">
              <service.icon className="h-3.5 w-3.5" aria-hidden /> Our services
            </span>
            <h1 className="mt-5 font-display text-4xl font-semibold leading-[1.1] tracking-tight sm:text-5xl">
              {service.title}
            </h1>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-muted-foreground">
              {service.hero}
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
                All Services
              </Link>
            </div>
          </Reveal>
          <Reveal delay={0.12}>
            <div className="glass relative rounded-3xl p-2.5 shadow-2xl shadow-primary/20">
              <div className="relative aspect-[4/3] overflow-hidden rounded-2xl">
                <Image
                  src={`/images/${service.image}`}
                  alt={service.title}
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

      {/* BODY */}
      <section className="px-4 py-16 sm:px-6">
        <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-5">
          <Reveal className="lg:col-span-3">
            <div className="space-y-5 text-base leading-relaxed text-foreground/85">
              {service.description.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>
            <div className="glass mt-8 rounded-2xl p-6">
              <p className="font-display text-sm font-semibold uppercase tracking-wider text-accent">
                Ideal for
              </p>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {service.idealFor}
              </p>
            </div>
          </Reveal>
          <Reveal delay={0.1} className="lg:col-span-2">
            <div className="glass-card p-7">
              <h2 className="flex items-center gap-2 font-display text-xl font-semibold text-primary">
                <Sparkles className="h-5 w-5 text-accent" aria-hidden />
                What&apos;s included
              </h2>
              <ul className="mt-5 space-y-3.5">
                {service.features.map((f) => (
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
                  "btn-gradient mt-7 w-full rounded-full"
                )}
              >
                Request a Quote
              </Link>
              <p className="mt-3 text-center text-xs text-muted-foreground">
                Questions? Call {SITE.phone}
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* OTHER SERVICES */}
      <section className="px-4 py-16 sm:px-6">
        <div className="mx-auto max-w-6xl">
          <Reveal>
            <h2 className="font-display text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
              Explore other services
            </h2>
          </Reveal>
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {others.map((s, i) => (
              <Reveal key={s.slug} delay={i * 0.08}>
                <Link
                  href={`/services/${s.slug}`}
                  className="glass-card group flex h-full items-start gap-4 p-5"
                >
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                    <s.icon className="h-5 w-5" aria-hidden />
                  </span>
                  <span>
                    <span className="block font-display font-semibold text-primary">
                      {s.title}
                    </span>
                    <span className="mt-1 block text-sm text-muted-foreground">
                      {s.tagline}
                    </span>
                    <span className="mt-2 inline-flex items-center gap-1 text-sm font-semibold text-accent">
                      Learn more
                      <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden />
                    </span>
                  </span>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
