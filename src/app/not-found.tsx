import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Umbrella } from "lucide-react";
import { cn } from "@/lib/utils";
import { buttonVariants } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Page Not Found",
  description: "The page you are looking for does not exist.",
};

export default function NotFound() {
  return (
    <section className="relative overflow-hidden px-4 pb-24 pt-16 sm:px-6">
      <div className="blob -left-24 -top-24 h-80 w-80 bg-accent/50" aria-hidden />
      <div className="blob right-0 top-24 h-96 w-96 bg-primary/40" aria-hidden />
      <div className="relative z-10 mx-auto max-w-2xl">
        <div className="glass-card p-10 text-center sm:p-14">
          <span className="btn-gradient mx-auto flex h-16 w-16 items-center justify-center rounded-full">
            <Umbrella className="h-8 w-8 text-white" aria-hidden />
          </span>
          <p className="mt-8 font-display text-7xl font-semibold text-primary">
            404
          </p>
          <h1 className="mt-3 font-display text-2xl font-semibold tracking-tight sm:text-3xl">
            This shade structure does not exist — yet
          </h1>
          <p className="mx-auto mt-4 max-w-md leading-relaxed text-muted-foreground">
            The page you were looking for has moved or never existed. Let us
            point you back to the sunny side.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Link
              href="/"
              className={cn(buttonVariants({ size: "lg" }), "btn-gradient rounded-full px-7")}
            >
              Back Home <ArrowRight className="ml-2 h-4 w-4" aria-hidden />
            </Link>
            <Link
              href="/contact"
              className={cn(
                buttonVariants({ size: "lg", variant: "outline" }),
                "rounded-full border-primary/30 bg-white/70 px-7 text-primary backdrop-blur hover:bg-white/90 hover:text-primary"
              )}
            >
              Contact Us
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
