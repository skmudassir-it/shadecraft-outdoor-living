"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Umbrella, Menu } from "lucide-react";
import { cn } from "@/lib/utils";
import { buttonVariants } from "@/components/ui/button";
import {
  Sheet,
  SheetTrigger,
  SheetClose,
  SheetContent,
  SheetTitle,
} from "@/components/ui/sheet";
import { navLinks } from "@/lib/data";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 sm:px-6">
      <div
        className={cn(
          "glass mx-auto mt-3 flex max-w-6xl items-center justify-between gap-3 rounded-full py-2 pl-4 pr-2 shadow-lg shadow-primary/10 transition-all duration-300",
          scrolled && "bg-white/85"
        )}
      >
        <Link
          href="/"
          className="flex min-h-11 items-center gap-2.5 rounded-full"
          aria-label="ShadeCraft Outdoor Living — home"
        >
          <span className="btn-gradient flex h-9 w-9 items-center justify-center rounded-full">
            <Umbrella className="h-5 w-5 text-white" aria-hidden />
          </span>
          <span className="leading-tight">
            <span className="block font-display text-lg font-semibold tracking-tight text-primary">
              ShadeCraft
            </span>
            <span className="hidden text-[10px] font-medium uppercase tracking-[0.18em] text-muted-foreground sm:block">
              Outdoor Living
            </span>
          </span>
        </Link>

        <nav className="hidden items-center gap-0.5 lg:flex" aria-label="Main">
          {navLinks.map((l) => {
            const active = pathname === l.href;
            return (
              <Link
                key={l.href}
                href={l.href}
                className={cn(
                  "flex min-h-11 items-center rounded-full px-4 text-sm font-medium text-foreground/80 transition-colors hover:bg-primary/10 hover:text-primary",
                  active && "bg-primary/10 text-primary"
                )}
                aria-current={active ? "page" : undefined}
              >
                {l.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <Link
            href="/contact"
            className={cn(
              buttonVariants({ size: "lg" }),
              "btn-gradient hidden rounded-full px-5 lg:inline-flex"
            )}
          >
            Get a Free Quote
          </Link>

          <Sheet>
            <SheetTrigger
              className="inline-flex h-11 w-11 items-center justify-center rounded-full text-foreground transition-colors hover:bg-primary/10 lg:hidden"
              aria-label="Open menu"
            >
              <Menu className="h-5 w-5" aria-hidden />
            </SheetTrigger>
            <SheetContent className="w-[85vw] max-w-sm rounded-l-3xl p-6">
              <SheetTitle className="font-display text-xl text-primary">
                ShadeCraft Outdoor Living
              </SheetTitle>
              <nav className="mt-6 flex flex-col gap-1" aria-label="Mobile">
                {navLinks.map((l) => {
                  const active = pathname === l.href;
                  return (
                    <SheetClose
                      render={<Link href={l.href} />}
                      key={l.href}
                      className={cn(
                        "flex min-h-12 items-center rounded-xl px-4 text-base font-medium text-foreground/85 transition-colors hover:bg-primary/10 hover:text-primary",
                        active && "bg-primary/10 text-primary"
                      )}
                    >
                      {l.label}
                    </SheetClose>
                  );
                })}
              </nav>
              <SheetClose
                render={
                  <Link href="/contact" className={cn(buttonVariants({ size: "lg" }), "btn-gradient mt-6 w-full rounded-full")} />
                }
              >
                Get a Free Quote
              </SheetClose>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
