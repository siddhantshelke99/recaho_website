import type { Metadata } from "next";
import { Container } from "@/components/common/Container";
import { Breadcrumb } from "@/components/common/Breadcrumb";
import { legalPolicies } from "@/data/legal";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Terms and Conditions | Recaho",
  description: "Official Terms and Conditions for using Recaho software, websites, and associated restaurant management services.",
  path: "/terms-and-conditions",
});

export default function TermsAndConditionsPage() {
  const policy = legalPolicies.terms;

  return (
    <main id="main" className="py-12 sm:py-16">
      <Container className="max-w-4xl">
        <Breadcrumb
          items={[
            { name: "Home", href: "/" },
            { name: "Terms & Conditions", href: "/terms-and-conditions" },
          ]}
        />

        <div className="mt-8 border-b border-line pb-6">
          <span className="text-xs font-semibold uppercase tracking-wider text-brand">Legal & Agreements</span>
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
