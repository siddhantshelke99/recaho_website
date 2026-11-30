import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { Star, Quote, ArrowRight, CheckCircle2, Building2, MapPin, Sparkles } from "lucide-react";
import { Container } from "@/components/common/Container";
import { Breadcrumb } from "@/components/common/Breadcrumb";
import { CTASection } from "@/components/common/CTASection";
import {
  verifiedBrands,
  customerTestimonials,
  customerCaseStudies,
  customerMetrics,
} from "@/data/customers";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "15,000+ Restaurants Trust Recaho | Customer Success Stories",
  description:
    "See why 15,000+ restaurants across India, the Middle East, Southeast Asia, and 18+ countries — from high-volume QSR chains to fine dining rooms — rely on Recaho POS.",
  path: "/customers",
  keywords: [
    "Recaho customer reviews",
    "restaurant POS case studies",
    "restaurant POS testimonials",
    "Hatke Vada POS case study",
    "restaurant operating platform reviews",
  ],
});

export default function CustomersPage() {
  return (
    <main id="main">
      <section className="relative overflow-hidden border-b border-line bg-gradient-to-b from-sand-100/70 via-sand-50/40 to-white py-12 sm:py-16 lg:py-20">
        <Container>
          <Breadcrumb
            items={[
              { name: "Home", href: "/" },
              { name: "Customer Stories", href: "/customers" },
            ]}
          />

          <div className="mt-8 max-w-3xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-brand/20 bg-brand/5 px-3 py-1 text-[0.75rem] font-semibold text-brand">
              <Sparkles className="size-3.5" aria-hidden />
              Proven Across 15,000+ Outlets
            </span>
            <h1 className="display-1 mt-4 text-ink">
              The Restaurant Platform Behind the Brands You Love
            </h1>
            <p className="lede mt-4 text-body">
              From 150-outlet quick service chains to chef-driven microbreweries and bustling sweet shops, see how hospitality operators cut turnaround times, control food costs, and scale with Recaho.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-4">
            {[
              { val: customerMetrics.businesses, label: "Restaurants & Outlets", sub: "Active globally" },
              { val: customerMetrics.countries, label: "Countries Deployed", sub: "Global footprint" },
              { val: customerMetrics.cities, label: "Cities Served", sub: "Tier-1 to regional hubs" },
              { val: customerMetrics.uptime, label: "Platform Uptime", sub: "With offline fallback" },
            ].map((stat) => (
              <div key={stat.label} className="rounded-[18px] border border-line bg-white p-5 shadow-xs">
                <p className="font-display text-2xl font-bold text-ink sm:text-3xl">{stat.val}</p>
                <p className="mt-1 text-xs font-semibold text-ink-700">{stat.label}</p>
                <p className="text-[0.68rem] text-muted">{stat.sub}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Featured Testimonials */}
      <section className="py-16 sm:py-20">
        <Container>
          <div className="max-w-2xl">
            <p className="font-display text-xs font-bold uppercase tracking-[0.1em] text-brand">
              Real Operator Feedback
            </p>
            <h2 className="display-2 mt-2 text-ink">
              What Restaurant Founders & Directors Say
            </h2>
            <p className="mt-3 text-sm text-body">
              Verified reviews from founders, directors, and restaurant group operators managing everyday service on Recaho.
            </p>
          </div>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {customerTestimonials.map((testimonial, idx) => (
              <div
                key={idx}
                className="flex flex-col justify-between rounded-[22px] border border-line bg-white p-7 shadow-xs transition-all hover:border-brand/30 hover:shadow-md"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="rounded-full bg-sand px-3 py-1 text-[0.72rem] font-medium text-ink-700">
                      {testimonial.segment}
                    </span>
                    <div className="flex text-amber-500">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="size-3.5 fill-current" aria-hidden />
                      ))}
                    </div>
                  </div>

                  <p className="mt-5 text-[0.9rem] leading-relaxed text-body">
                    &ldquo;{testimonial.quote}&rdquo;
                  </p>
                </div>

                <div className="mt-6 flex items-center gap-3 border-t border-line/60 pt-5">
                  <div className="grid size-10 shrink-0 place-items-center rounded-full bg-sand font-display text-sm font-bold text-ink">
                    {testimonial.ownerName.charAt(0)}
                  </div>
                  <div>
                    <p className="font-display text-sm font-bold text-ink">
                      {testimonial.ownerName}
                    </p>
                    <p className="text-xs text-muted">
                      {testimonial.ownerRole} · <span className="font-medium text-brand">{testimonial.brandName}</span>
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* In-Depth Case Studies */}
      <section className="border-t border-line bg-sand/20 py-16 sm:py-20">
        <Container>
          <div className="max-w-2xl">
            <p className="font-display text-xs font-bold uppercase tracking-[0.1em] text-brand">
              Proven Outcomes
            </p>
            <h2 className="display-2 mt-2 text-ink">
              In-Depth Success Case Studies
            </h2>
            <p className="mt-3 text-sm text-body">
              How hospitality brands solved high-volume bottlenecks, eliminated manual errors, and scaled their footprint.
            </p>
          </div>

          <div className="mt-12 space-y-8">
            {customerCaseStudies.map((study, idx) => (
              <div
                key={idx}
                className="overflow-hidden rounded-[24px] border border-line bg-white p-8 shadow-xs md:grid md:grid-cols-[1.2fr_0.8fr] md:gap-10 sm:p-10"
              >
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded-full bg-brand/10 px-3 py-1 text-[0.72rem] font-semibold text-brand">
                      {study.brand}
                    </span>
                    <span className="rounded-full bg-sand px-3 py-1 text-[0.72rem] font-medium text-ink-700">
                      {study.format}
                    </span>
                    <span className="text-xs text-muted">
                      {study.outlets}
                    </span>
                  </div>

                  <h3 className="mt-4 font-display text-xl font-bold tracking-tight text-ink sm:text-2xl">
                    {study.title}
                  </h3>

                  <div className="mt-6 space-y-3">
                    <p className="font-display text-xs font-bold uppercase tracking-[0.08em] text-muted">
                      Key Results Achieved
                    </p>
                    {study.results.map((res, i) => (
                      <div key={i} className="flex items-start gap-2.5 text-sm text-body">
                        <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-emerald-600" aria-hidden />
                        <span>{res}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-6 flex flex-col justify-between rounded-[20px] bg-sand/40 p-6 md:mt-0">
                  <div className="relative">
                    <Quote className="size-8 text-brand/20" aria-hidden />
                    <p className="mt-2 text-sm italic leading-relaxed text-body">
                      &ldquo;{study.quote}&rdquo;
                    </p>
                  </div>
                  <div className="mt-6 border-t border-line pt-4">
                    <p className="font-display text-sm font-bold text-ink">{study.author}</p>
                    <p className="text-xs text-muted">{study.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Brand Grid */}
      <section className="border-t border-line py-16 sm:py-20">
        <Container>
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-2xl">
              <p className="font-display text-xs font-bold uppercase tracking-[0.1em] text-brand">
                Trusted Network
              </p>
              <h2 className="display-2 mt-2 text-ink">
                Brands Running on Recaho
              </h2>
              <p className="mt-2 text-sm text-body">
                A selection of restaurants, cafés, QSRs, and retail food businesses powered by Recaho across India and international markets.
              </p>
            </div>
            <Link
              href="/book-demo"
              className="inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold text-brand hover:underline"
            >
              Join these brands <ArrowRight className="size-4" aria-hidden />
            </Link>
          </div>

          <div className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
            {verifiedBrands.slice(0, 48).map((brand, i) => (
              <div
                key={i}
                className="group flex flex-col items-center justify-center rounded-[16px] border border-line bg-white p-4 text-center transition-all hover:border-brand/40 hover:shadow-xs"
              >
                {brand.logo ? (
                  <div className="relative mb-2 size-12 overflow-hidden rounded-full border border-line/60 bg-sand/30">
                    <Image
                      src={brand.logo}
                      alt={brand.name}
                      fill
                      className="object-cover"
                      sizes="48px"
                    />
                  </div>
                ) : (
                  <div className="mb-2 grid size-12 place-items-center rounded-full bg-sand font-display text-xs font-bold text-ink-700">
                    {brand.name.charAt(0)}
                  </div>
                )}
                <p className="font-display text-xs font-bold text-ink line-clamp-1 group-hover:text-brand">
                  {brand.name}
                </p>
                <p className="mt-0.5 text-[0.66rem] text-muted line-clamp-1">
                  {brand.city}, {brand.country}
                </p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <CTASection
        heading="Ready to join 15,000+ thriving restaurants?"
        description="Book a personalised walkthrough today. We configure your menu, test your kitchen stations, and get your team ready in days."
        primaryLabel="Book a free demo"
        primaryHref="/book-demo"
      />
    </main>
  );
}
