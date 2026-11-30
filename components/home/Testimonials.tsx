import Link from "next/link";
import { Star, Quote, ShieldCheck, ArrowRight } from "lucide-react";
import { Container, Section } from "@/components/common/Container";
import { Reveal } from "@/components/common/Reveal";
import { MaskReveal } from "@/components/motion/ScrollFX";
import { SectionHeading } from "@/components/common/SectionHeading";
import { ButtonLink } from "@/components/common/Button";
import { customerTestimonials } from "@/data/customers";
import { LogoMarquee } from "@/components/common/LogoMarquee";

const formats = [
  "Fine Dining",
  "Quick Service (QSR)",
  "Cafés & Bakeries",
  "Cloud Kitchens",
  "Pubs & Breweries",
  "Sweet Shops",
  "Pizza Restaurants",
  "Ice Cream Parlours",
  "Multi-Outlet Chains",
  "Food Courts",
];

export function Testimonials() {
  return (
    <Section id="customers" className="relative overflow-hidden bg-ink">
      <div aria-hidden className="absolute inset-0 grid-lines-dark opacity-40" />
      <div aria-hidden className="absolute -left-24 top-10 size-[26rem] rounded-full bg-brand/20 blur-[120px]" />
      <Container className="relative">
        <div className="grid gap-8 lg:grid-cols-[1fr_0.85fr] lg:items-end">
          <MaskReveal>
            <SectionHeading
              tone="dark"
              eyebrow="Customer stories"
              title="Restaurants that run on Recaho stay on it."
              description="From 150-outlet quick service chains to chef-driven pubs and sweet shop empires, see how hospitality operators cut turnaround times and scale on Recaho."
            />
          </MaskReveal>
          <div className="rounded-xl border border-white/10 bg-white/[0.04] p-5">
            <div className="flex items-center gap-2 text-white/85">
              <ShieldCheck className="size-4 text-brand-100" aria-hidden />
              <p className="text-[0.82rem] font-semibold">15,000+ Verified Outlets Globally</p>
            </div>
            <p className="mt-1.5 text-[0.8rem] leading-relaxed text-white/55">
              Read verified customer testimonials, brand case studies, and discover how restaurants across 18+ countries operate on Recaho POS.
            </p>
            <div className="mt-4 flex flex-wrap gap-3">
              <ButtonLink
                href="/customers"
                variant="outline-light"
                size="sm"
                withArrow
              >
                Read all customer stories
              </ButtonLink>
              <ButtonLink
                href="/book-demo"
                size="sm"
              >
                Book a demo
              </ButtonLink>
            </div>
          </div>
        </div>

        <Reveal delay={0.08}>
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {customerTestimonials.slice(0, 6).map((testimonial, idx) => (
            <figure
              key={idx}
              className="flex flex-col justify-between rounded-[var(--radius-card)] border border-white/10 bg-white/[0.04] p-6 transition-all hover:border-white/20 hover:bg-white/[0.07]"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="rounded-full bg-white/10 px-2.5 py-0.5 text-[0.68rem] font-medium text-white/80">
                    {testimonial.segment}
                  </span>
                  <div className="flex text-amber-400">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="size-3 fill-current" aria-hidden />
                    ))}
                  </div>
                </div>
                <p className="mt-4 text-[0.86rem] leading-relaxed text-white/80">
                  &ldquo;{testimonial.quote.length > 200 ? `${testimonial.quote.slice(0, 197)}...` : testimonial.quote}&rdquo;
                </p>
              </div>

              <figcaption className="mt-6 border-t border-white/10 pt-4">
                <p className="font-display text-[0.92rem] font-bold text-white">{testimonial.ownerName}</p>
                <p className="text-[0.74rem] text-white/50">
                  {testimonial.ownerRole} · <span className="font-medium text-brand-100">{testimonial.brandName}</span>
                </p>
              </figcaption>
            </figure>
          ))}
        </div>
        </Reveal>

        <div className="mt-10 flex items-center justify-between border-t border-white/10 pt-6">
          <p className="text-xs text-white/60">
            Trusted by 15,000+ businesses across 18+ countries and 300+ cities
          </p>
          <Link
            href="/customers"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-brand-100 hover:text-white"
          >
            Explore 130+ brand references <ArrowRight className="size-3.5" aria-hidden />
          </Link>
        </div>

        <div className="mt-9">
          <p className="mb-3 text-[0.7rem] font-semibold uppercase tracking-[0.12em] text-white/40">
            Formats running on Recaho
          </p>
          <LogoMarquee items={formats} tone="dark" ariaLabel="Restaurant formats using Recaho" />
        </div>
      </Container>
    </Section>
  );
}
