import type { Metadata } from "next";
import Link from "next/link";
import { Briefcase, Heart, Rocket, Coffee, ShieldCheck, MapPin, ArrowRight, Check } from "lucide-react";
import { Container } from "@/components/common/Container";
import { Breadcrumb } from "@/components/common/Breadcrumb";
import { CTASection } from "@/components/common/CTASection";
import { careersData } from "@/data/careers";
import { buildMetadata } from "@/lib/seo";
import { site } from "@/lib/site";

export const metadata: Metadata = buildMetadata({
  title: "Careers at Recaho | Join Our Team",
  description:
    "Explore high-impact career opportunities in restaurant technology and SaaS. Open roles across field sales, full-stack software engineering, customer support, and POS implementation.",
  path: "/careers",
  keywords: [
    "Recaho careers",
    "restaurant tech jobs India",
    "SaaS sales executive jobs",
    "POS software engineer jobs",
    "startup jobs Pune Mumbai Bangalore",
  ],
});

export default function CareersPage() {
  return (
    <main id="main">
      <section className="relative overflow-hidden border-b border-line bg-gradient-to-b from-sand-100/70 via-sand-50/40 to-white py-12 sm:py-16 lg:py-20">
        <Container>
          <Breadcrumb
            items={[
              { name: "Home", href: "/" },
              { name: "Careers", href: "/careers" },
            ]}
          />

          <div className="mt-8 max-w-3xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-brand/20 bg-brand/5 px-3 py-1 text-[0.75rem] font-semibold text-brand">
              <Briefcase className="size-3.5" aria-hidden />
              We Are Hiring
            </span>
            <h1 className="display-1 mt-4 text-ink">
              {careersData.title}
            </h1>
            <p className="lede mt-4 text-body">
              {careersData.tagline}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href="#openings"
                className="inline-flex items-center justify-center rounded-full bg-brand px-6 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-brand-600"
              >
                View open positions
              </a>
              <Link
                href="/about"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-ink-700 hover:text-brand"
              >
                Learn about Recaho <ArrowRight className="size-4" aria-hidden />
              </Link>
            </div>
          </div>
        </Container>
      </section>

      {/* Culture Pillars */}
      <section className="py-16 sm:py-20">
        <Container>
          <div className="max-w-2xl">
            <p className="font-display text-xs font-bold uppercase tracking-[0.1em] text-brand">
              Life at Recaho
            </p>
            <h2 className="display-2 mt-2 text-ink">
              Our Core Cultural Values
            </h2>
            <p className="mt-3 text-sm text-body">
              We operate with high trust, radical candor, and deep empathy for the restaurant teams working long weekend shifts.
            </p>
          </div>

          <div className="mt-12 grid gap-6 sm:grid-cols-3">
            {careersData.culture.map((c, idx) => (
              <div
                key={idx}
                className="rounded-[22px] border border-line bg-white p-7 shadow-xs"
              >
                <div className="grid size-10 place-items-center rounded-xl bg-sand text-ink-700">
                  {idx === 0 ? <Rocket className="size-5" /> : idx === 1 ? <Heart className="size-5" /> : <Coffee className="size-5" />}
                </div>
                <h3 className="mt-4 font-display text-base font-bold text-ink">{c.title}</h3>
                <p className="mt-2 text-xs leading-relaxed text-body">{c.description}</p>
              </div>
            ))}
          </div>

          {/* Perks */}
          <div className="mt-14 rounded-[24px] border border-line bg-sand/30 p-8 sm:p-10">
            <h3 className="font-display text-lg font-bold text-ink">
              Perks, Growth & Benefits
            </h3>
            <div className="mt-6 grid gap-4 sm:grid-cols-2 md:grid-cols-3">
              {careersData.perks.map((perk, i) => (
                <div key={i} className="flex items-start gap-2.5 text-xs text-body">
                  <Check className="mt-0.5 size-4 shrink-0 text-brand" aria-hidden />
                  <span>{perk}</span>
                </div>
              ))}
            </div>
          </div>
        </Container>
      </section>

      {/* Open Positions */}
      <section className="border-t border-line bg-sand/20 py-16 sm:py-20" id="openings">
        <Container>
          <div className="max-w-2xl">
            <p className="font-display text-xs font-bold uppercase tracking-[0.1em] text-brand">
              Join Our Mission
            </p>
            <h2 className="display-2 mt-2 text-ink">
              Open Positions ({careersData.openings.length})
            </h2>
            <p className="mt-3 text-sm text-body">
              Find your next role and build tools that empower thousands of restaurant businesses.
            </p>
          </div>

          <div className="mt-10 space-y-6">
            {careersData.openings.map((job) => (
              <div
                key={job.id}
                className="rounded-[22px] border border-line bg-white p-7 shadow-xs transition-all hover:border-brand/40 hover:shadow-md md:p-8"
              >
                <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="rounded-full bg-brand/10 px-3 py-0.5 text-[0.7rem] font-semibold text-brand">
                        {job.department}
                      </span>
                      <span className="rounded-full bg-sand px-3 py-0.5 text-[0.7rem] font-medium text-ink-700">
                        {job.type}
                      </span>
                      <span className="text-xs text-muted">
                        Exp: {job.experience}
                      </span>
                    </div>

                    <h3 className="mt-3 font-display text-xl font-bold text-ink">
                      {job.title}
                    </h3>

                    <div className="mt-2 flex flex-wrap items-center gap-2 text-xs text-muted">
                      <MapPin className="size-3.5 text-muted" aria-hidden />
                      <span>{job.locations.join(", ")}</span>
                    </div>

                    <p className="mt-4 text-xs leading-relaxed text-body">
                      {job.description}
                    </p>

                    <div className="mt-5 space-y-1.5">
                      <p className="text-[0.72rem] font-bold uppercase tracking-wider text-muted">Who we are looking for:</p>
                      {job.requirements.map((req, rIdx) => (
                        <div key={rIdx} className="flex items-start gap-2 text-xs text-body">
                          <span className="text-brand font-bold">•</span>
                          <span>{req}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="mt-4 md:mt-0 md:shrink-0">
                    <a
                      href={`mailto:careers@recaho.com?subject=${encodeURIComponent(`Application for ${job.title}`)}&body=${encodeURIComponent(`Hi Recaho Team,\n\nI would like to apply for the position of ${job.title}.\n\nPlease find attached my resume and details.\n\nBest regards,\n[Your Name]\n[Your Contact Number]`)}`}
                      className="inline-flex items-center justify-center rounded-full bg-brand px-6 py-2.5 text-xs font-semibold text-white shadow-xs transition-colors hover:bg-brand-600"
                    >
                      Apply for this role
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <CTASection
        heading="Don't see an exact match?"
        description="We are always looking for exceptional engineers, product designers, and sales closers. Send your portfolio and resume to our talent team."
        primaryLabel="Send an open application"
        primaryHref="mailto:careers@recaho.com?subject=Open%20Application%20at%20Recaho"
      />
    </main>
  );
}
