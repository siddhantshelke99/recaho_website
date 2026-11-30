import type { Metadata } from "next";
import { Container } from "@/components/common/Container";
import { Breadcrumb } from "@/components/common/Breadcrumb";
import { legalPolicies } from "@/data/legal";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Refund and Cancellation Policy | Recaho",
  description: "Official Refund and Cancellation Policy of Recaho Digital Pvt. Ltd. governing software licenses, subscriptions, and services.",
  path: "/refund-policy",
});

export default function RefundPolicyPage() {
  const policy = legalPolicies.refund;

  return (
    <main id="main" className="py-12 sm:py-16">
      <Container className="max-w-4xl">
        <Breadcrumb
          items={[
            { name: "Home", href: "/" },
            { name: "Refund Policy", href: "/refund-policy" },
          ]}
        />

        <div className="mt-8 border-b border-line pb-6">
          <span className="text-xs font-semibold uppercase tracking-wider text-brand">Commercial Terms</span>
          <h1 className="display-1 mt-2 text-ink">{policy.title}</h1>
          <p className="mt-2 text-xs text-muted">Last Updated: {policy.lastUpdated}</p>
        </div>

        <div
          className="prose prose-lg mt-10 max-w-none prose-headings:font-display prose-headings:font-bold prose-headings:text-ink prose-p:leading-relaxed prose-p:text-body prose-li:text-body"
          dangerouslySetInnerHTML={{ __html: policy.content }}
        />
      </Container>
    </main>
  );
}
