import type { Metadata } from "next";
import Link from "next/link";
import { Handshake, Award, TrendingUp, Users, ShieldCheck, CheckCircle2, ArrowRight } from "lucide-react";
import { Container } from "@/components/common/Container";
import { Breadcrumb } from "@/components/common/Breadcrumb";
import { ButtonLink } from "@/components/common/Button";
import { CTASection } from "@/components/common/CTASection";
import { partnerProgram } from "@/data/partner";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Become a Channel Partner & Reseller | Recaho POS",
  description:
    "Partner with Recaho to distribute industry-leading restaurant POS and management software. Earn attractive upfront margins, lifetime recurring revenue, and white-glove onboarding.",
  path: "/partner",
  keywords: [
    "restaurant POS partner program",
    "POS reseller program India",
    "hospitality software distributor",
    "restaurant tech franchise",
  ],
});

export default function PartnerPage() {
  return (
    <main id="main">
      <section className="relative overflow-hidden border-b border-line bg-gradient-to-b from-sand-100/70 via-sand-50/40 to-white py-12 sm:py-16 lg:py-20">
        <Container>
          <Breadcrumb
            items={[
              { name: "Home", href: "/" },
              { name: "Partner Program", href: "/partner" },
            ]}
          />

          <div className="mt-8 max-w-3xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-brand/20 bg-brand/5 px-3 py-1 text-[0.75rem] font-semibold text-brand">
              <Handshake className="size-3.5" aria-hidden />
              Global Partner Network
            </span>
            <h1 className="display-1 mt-4 text-ink">
              {partnerProgram.title}
            </h1>
            <p className="lede mt-4 text-body">
              {partnerProgram.tagline}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <ButtonLink href="/contact?topic=partnership">
                Apply as a partner
              </ButtonLink>
              <a
                href="#tiers"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-ink-700 hover:text-brand"
              >
                View partner tiers <ArrowRight className="size-4" aria-hidden />
              </a>
            </div>
          </div>

          <div className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-4">
            {[
              { val: "Up to 35%", label: "Upfront Margin", sub: "On software & hardware" },
              { val: "Lifetime", label: "Recurring Commissions", sub: "On annual client renewals" },
              { val: "100%", label: "Lead Sharing", sub: "Inbound leads in your city" },
              { val: "24/7", label: "Partner Escalation", sub: "Dedicated enablement team" },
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

      {/* Benefits */}
      <section className="py-16 sm:py-20">
        <Container>
          <div className="max-w-2xl">
            <p className="font-display text-xs font-bold uppercase tracking-[0.1em] text-brand">
              Why Partner With Recaho
            </p>
            <h2 className="display-2 mt-2 text-ink">
              Everything You Need to Build a Profitable SaaS Business
            </h2>
            <p className="mt-3 text-sm text-body">
              We provide the technology, product certifications, marketing assets, and co-selling support so you can focus on building relationships with restaurant owners.
            </p>
          </div>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {partnerProgram.benefits.map((benefit, idx) => (
              <div
                key={idx}
                className="rounded-[22px] border border-line bg-white p-7 shadow-xs transition-all hover:border-brand/40 hover:shadow-md"
              >
                <div className="grid size-10 place-items-center rounded-xl bg-brand/10 text-brand">
                  <TrendingUp className="size-5" aria-hidden />
                </div>
                <h3 className="mt-4 font-display text-base font-bold text-ink">
                  {benefit.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-body">
                  {benefit.description}
                </p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Partner Tiers */}
      <section className="border-t border-line bg-sand/20 py-16 sm:py-20" id="tiers">
        <Container>
          <div className="max-w-2xl">
            <p className="font-display text-xs font-bold uppercase tracking-[0.1em] text-brand">
              Partnership Models
            </p>
            <h2 className="display-2 mt-2 text-ink">
              Choose the Partnership Tier That Fits Your Model
            </h2>
            <p className="mt-3 text-sm text-body">
              From pure referral agreements to full regional distribution rights with local installation and first-line support.
            </p>
          </div>

          <div className="mt-12 grid gap-8 lg:grid-cols-3">
            {partnerProgram.tiers.map((tier, idx) => (
              <div
                key={idx}
                className="flex flex-col justify-between rounded-[24px] border border-line bg-white p-8 shadow-xs transition-all hover:border-brand/40 hover:shadow-lg"
              >
                <div>
                  <span className="rounded-full bg-brand/10 px-3 py-1 text-[0.72rem] font-semibold text-brand">
                    {tier.badge}
                  </span>
                  <h3 className="mt-4 font-display text-xl font-bold text-ink">
                    {tier.name}
                  </h3>
                  <div className="mt-4 rounded-xl bg-sand/50 p-4">
                    <p className="text-[0.7rem] uppercase tracking-wider text-muted font-semibold">Earnings Potential</p>
                    <p className="mt-1 font-display text-base font-bold text-brand">{tier.commission}</p>
                  </div>

                  <div className="mt-6 space-y-3">
                    <p className="text-xs font-bold text-ink">Best Suited For:</p>
                    <p className="text-xs leading-relaxed text-body">{tier.idealFor}</p>

                    <p className="mt-4 text-xs font-bold text-ink">Your Role:</p>
                    <p className="text-xs leading-relaxed text-body">{tier.responsibilities}</p>
                  </div>
                </div>

                <div className="mt-8 border-t border-line pt-6">
                  <Link
                    href={`/contact?topic=partnership&tier=${encodeURIComponent(tier.name)}`}
                    className="inline-flex w-full items-center justify-center rounded-full bg-ink px-5 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-brand"
                  >
                    Apply for {tier.name}
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Partner FAQs */}
      <section className="border-t border-line py-16 sm:py-20">
        <Container className="max-w-4xl">
          <div className="text-center">
            <h2 className="display-2 text-ink">
              Partner Program Questions
            </h2>
            <p className="mt-2 text-sm text-body">
              Frequently asked questions by prospective resellers and technology consultants.
            </p>
          </div>

          <div className="mt-10 divide-y divide-line rounded-[20px] border border-line bg-white shadow-xs">
            {partnerProgram.faqs.map((faq, idx) => (
              <div key={idx} className="p-6 sm:p-7">
                <h3 className="font-display text-base font-bold text-ink">
                  {faq.question}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-body">
                  {faq.answer}
                </p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <CTASection
        heading="Ready to partner with Recaho?"
        description="Speak with our Global Partner Director to discuss regional territory availability and commercial margins."
        primaryLabel="Become a partner"
        primaryHref="/contact?topic=partnership"
      />
    </main>
  );
}
