import type { Metadata } from "next";
import Link from "next/link";
import { HelpCircle, Phone, Mail, MessageSquare, Sparkles, ArrowRight } from "lucide-react";
import { Container } from "@/components/common/Container";
import { Breadcrumb } from "@/components/common/Breadcrumb";
import { CTASection } from "@/components/common/CTASection";
import { masterFaqDirectory } from "@/data/faq-directory";
import { buildMetadata } from "@/lib/seo";
import { site } from "@/lib/site";

export const metadata: Metadata = buildMetadata({
  title: "Frequently Asked Questions (FAQ) | Recaho Restaurant POS",
  description:
    "Find answers to common questions about Recaho: billing & POS features, kitchen display screens, recipe inventory, online order integrations, hardware compatibility, and security.",
  path: "/faq",
  keywords: [
    "Recaho FAQ",
    "restaurant POS questions",
    "offline billing FAQ",
    "KDS kitchen screen questions",
    "restaurant software hardware support",
  ],
});

export default function FAQDirectoryPage() {
  return (
    <main id="main">
      <section className="relative overflow-hidden border-b border-line bg-gradient-to-b from-sand-100/70 via-sand-50/40 to-white py-12 sm:py-16">
        <Container>
          <Breadcrumb
            items={[
              { name: "Home", href: "/" },
              { name: "FAQ", href: "/faq" },
            ]}
          />

          <div className="mt-8 max-w-3xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-brand/20 bg-brand/5 px-3 py-1 text-[0.75rem] font-semibold text-brand">
              <HelpCircle className="size-3.5" aria-hidden />
              Help & Information Center
            </span>
            <h1 className="display-1 mt-4 text-ink">
              Frequently Asked Questions
            </h1>
            <p className="lede mt-4 text-body">
              Everything you need to know about billing, kitchen operations, multi-outlet inventory, delivery aggregator integrations, and data security on Recaho.
            </p>
          </div>

          <div className="mt-10 grid gap-4 sm:grid-cols-3">
            <div className="rounded-[18px] border border-line bg-white p-5 shadow-xs">
              <Phone className="size-5 text-brand" aria-hidden />
              <p className="mt-3 font-display text-sm font-bold text-ink">Sales & Demos</p>
              <p className="mt-1 text-xs text-muted">Call our solution experts directly</p>
              <a href={`tel:${site.phones[0].replace(/\s/g, "")}`} className="mt-2 block font-semibold text-brand text-xs hover:underline">
                {site.phones[0]}
              </a>
            </div>

            <div className="rounded-[18px] border border-line bg-white p-5 shadow-xs">
              <MessageSquare className="size-5 text-brand" aria-hidden />
              <p className="mt-3 font-display text-sm font-bold text-ink">Customer Support</p>
              <p className="mt-1 text-xs text-muted">24/7 technical hotline for active outlets</p>
              <a href={`tel:${site.supportPhone}`} className="mt-2 block font-semibold text-brand text-xs hover:underline">
                {site.supportPhone}
              </a>
            </div>

            <div className="rounded-[18px] border border-line bg-white p-5 shadow-xs">
              <Mail className="size-5 text-brand" aria-hidden />
              <p className="mt-3 font-display text-sm font-bold text-ink">Email Enquiries</p>
              <p className="mt-1 text-xs text-muted">General and partner correspondence</p>
              <a href={`mailto:${site.email}`} className="mt-2 block font-semibold text-brand text-xs hover:underline">
                {site.email}
              </a>
            </div>
          </div>
        </Container>
      </section>

      {/* Categorized FAQs */}
      <section className="py-16 sm:py-20">
        <Container className="max-w-4xl space-y-16">
          {masterFaqDirectory.map((category) => (
            <div key={category.category} className="scroll-mt-24" id={category.category.toLowerCase().replace(/\s+/g, "-")}>
              <div className="border-b border-line pb-4">
                <span className="text-[0.72rem] font-bold uppercase tracking-[0.1em] text-brand">
                  {category.category}
                </span>
                <h2 className="display-2 mt-1 text-ink">
                  {category.title}
                </h2>
                <p className="mt-1.5 text-xs text-muted">
                  {category.description}
                </p>
              </div>

              <div className="mt-6 divide-y divide-line rounded-[20px] border border-line bg-white shadow-xs">
                {category.faqs.map((faq, idx) => (
                  <details
                    key={idx}
                    className="group p-6 sm:p-7 [&_summary::-webkit-details-marker]:hidden"
                  >
                    <summary className="flex cursor-pointer items-start justify-between gap-4">
                      <h3 className="font-display text-base font-bold text-ink group-hover:text-brand">
                        {faq.question}
                      </h3>
                      <span className="ml-4 flex size-6 shrink-0 items-center justify-center rounded-full bg-sand text-ink transition-transform group-open:rotate-45">
                        +
                      </span>
                    </summary>
                    <p className="mt-4 text-sm leading-relaxed text-body">
                      {faq.answer}
                    </p>
                  </details>
                ))}
              </div>
            </div>
          ))}
        </Container>
      </section>

      <CTASection
        heading="Still have questions about your restaurant setup?"
        description="Book a one-on-one live demonstration. Our specialists will walk through your exact menu, floor plan, and kitchen workflow."
        primaryLabel="Book a free demo"
        primaryHref="/book-demo"
      />
    </main>
  );
}
