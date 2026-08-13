"use client";

import Image from "next/image";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Loader2, MapPin, Phone, Mail, Clock, Send } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from "@/components/ui/select";
import { quoteSchema, type QuoteInput } from "@/lib/quote-schema";
import { services, SITE } from "@/lib/data";

const defaultValues: QuoteInput = {
  name: "",
  email: "",
  phone: "",
  service: "",
  message: "",
};

export default function ContactPage() {
  const {
    register,
    handleSubmit,
    control,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<QuoteInput>({
    resolver: zodResolver(quoteSchema),
    defaultValues,
  });

  async function onSubmit(data: QuoteInput) {
    try {
      const res = await fetch("/api/quote", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const json = (await res.json()) as {
        success: boolean;
        message?: string;
        errors?: string[];
      };
      if (res.ok && json.success) {
        toast.success("Quote request received!", {
          description:
            "Thank you — one of our designers will be in touch within one business day.",
        });
        reset(defaultValues);
      } else {
        toast.error("Something went wrong", {
          description: json.errors?.[0] ?? "Please try again.",
        });
      }
    } catch {
      toast.error("Network error", {
        description: "Could not reach the server. Please try again.",
      });
    }
  }

  return (
    <>
      {/* HERO */}
      <section className="relative overflow-hidden px-4 pb-12 pt-8 sm:px-6">
        <div className="blob -left-24 -top-24 h-80 w-80 bg-accent/50" aria-hidden />
        <div className="blob right-0 top-24 h-96 w-96 bg-primary/40" aria-hidden />
        <div className="relative z-10 mx-auto max-w-6xl">
          <div className="mx-auto max-w-2xl text-center">
            <span className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-white/70 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-primary backdrop-blur">
              <Send className="h-3.5 w-3.5" aria-hidden /> Free quote
            </span>
            <h1 className="mt-5 font-display text-4xl font-semibold leading-[1.1] tracking-tight sm:text-5xl">
              Let&apos;s design your{" "}
              <span className="text-primary">outdoor room</span>
            </h1>
            <p className="mt-5 text-lg leading-relaxed text-muted-foreground">
              Tell us about your space and we will reply within one business
              day with next steps and a free survey slot.
            </p>
          </div>
        </div>
      </section>

      {/* FORM + INFO */}
      <section className="px-4 py-10 sm:px-6">
        <div className="mx-auto grid max-w-6xl gap-8 lg:grid-cols-5">
          <div className="glass-card p-7 sm:p-9 lg:col-span-3">
            <h2 className="font-display text-2xl font-semibold text-primary">
              Request your free quote
            </h2>
            <p className="mt-2 text-sm text-muted-foreground">
              Fields marked with an asterisk are required.
            </p>
            <form
              onSubmit={handleSubmit(onSubmit)}
              className="mt-7 space-y-5"
              noValidate
            >
              <div className="grid gap-5 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="name">
                    Full name <span className="text-accent">*</span>
                  </Label>
                  <Input
                    id="name"
                    placeholder="Jane Miller"
                    autoComplete="name"
                    aria-invalid={!!errors.name}
                    {...register("name")}
                  />
                  {errors.name && (
                    <p className="text-sm text-destructive">{errors.name.message}</p>
                  )}
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email">
                    Email <span className="text-accent">*</span>
                  </Label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="jane@example.com"
                    autoComplete="email"
                    aria-invalid={!!errors.email}
                    {...register("email")}
                  />
                  {errors.email && (
                    <p className="text-sm text-destructive">{errors.email.message}</p>
                  )}
                </div>
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="phone">Phone</Label>
                  <Input
                    id="phone"
                    type="tel"
                    placeholder="(973) 555-0123"
                    autoComplete="tel"
                    {...register("phone")}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="service">
                    Service of interest <span className="text-accent">*</span>
                  </Label>
                  <Controller
                    control={control}
                    name="service"
                    render={({ field }) => (
                      <Select
                        value={field.value}
                        onValueChange={(v) => field.onChange(v ?? "")}
                      >
                        <SelectTrigger
                          id="service"
                          className="w-full"
                          aria-invalid={!!errors.service}
                        >
                          <SelectValue placeholder="Choose a service" />
                        </SelectTrigger>
                        <SelectContent>
                          {services.map((s) => (
                            <SelectItem key={s.slug} value={s.title}>
                              {s.title}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    )}
                  />
                  {errors.service && (
                    <p className="text-sm text-destructive">
                      {errors.service.message}
                    </p>
                  )}
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="message">
                  Tell us about your project{" "}
                  <span className="text-accent">*</span>
                </Label>
                <Textarea
                  id="message"
                  rows={5}
                  placeholder="e.g. We have a 20 ft x 14 ft deck off the kitchen that bakes in the afternoon sun, and we are thinking about a pergola with motorized louvers…"
                  aria-invalid={!!errors.message}
                  {...register("message")}
                />
                {errors.message && (
                  <p className="text-sm text-destructive">
                    {errors.message.message}
                  </p>
                )}
              </div>

              <Button
                type="submit"
                size="lg"
                disabled={isSubmitting}
                className="btn-gradient w-full rounded-full text-base"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" aria-hidden />
                    Sending…
                  </>
                ) : (
                  <>
                    Send Quote Request <Send className="ml-2 h-4 w-4" aria-hidden />
                  </>
                )}
              </Button>
              <p className="text-center text-xs text-muted-foreground">
                We respect your privacy — your details are never shared or
                sold.
              </p>
            </form>
          </div>

          <div className="space-y-5 lg:col-span-2">
            <div className="glass-card p-7">
              <h2 className="font-display text-xl font-semibold text-primary">
                Contact details
              </h2>
              <ul className="mt-5 space-y-4 text-sm text-muted-foreground">
                <li className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-accent" aria-hidden />
                  <span>
                    {SITE.address}
                    <br />
                    Montclair, NJ 07042
                  </span>
                </li>
                <li>
                  <a
                    href={SITE.phoneHref}
                    className="flex items-center gap-3 transition-colors hover:text-primary"
                  >
                    <Phone className="h-5 w-5 shrink-0 text-accent" aria-hidden />
                    {SITE.phone}
                  </a>
                </li>
                <li>
                  <a
                    href={`mailto:${SITE.email}`}
                    className="flex items-center gap-3 transition-colors hover:text-primary"
                  >
                    <Mail className="h-5 w-5 shrink-0 text-accent" aria-hidden />
                    {SITE.email}
                  </a>
                </li>
                <li className="flex items-start gap-3">
                  <Clock className="mt-0.5 h-5 w-5 shrink-0 text-accent" aria-hidden />
                  <span>
                    {SITE.hours}
                    <br />
                    Sunday by appointment
                  </span>
                </li>
              </ul>
            </div>
            <div className="glass relative overflow-hidden rounded-3xl p-2.5">
              <div className="relative aspect-[4/3] overflow-hidden rounded-2xl">
                <Image
                  src="/images/cta.jpg"
                  alt="A warm glowing outdoor living space at dusk"
                  fill
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover"
                />
              </div>
            </div>
            <div className="glass rounded-3xl p-6">
              <p className="font-display text-lg font-semibold text-primary">
                Prefer to talk it through?
              </p>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                Call us directly at {SITE.phone} — a designer, not a call
                center, answers.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
