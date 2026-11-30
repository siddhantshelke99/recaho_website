import type { Metadata } from "next";
import { Container } from "@/components/common/Container";
import { Breadcrumb } from "@/components/common/Breadcrumb";
import { legalPolicies } from "@/data/legal";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Privacy Policy | Recaho",
  description: "Official Privacy Policy of Recaho Digital Pvt. Ltd. Learn how we collect, store, and safeguard your data.",
  path: "/privacy-policy",
});

export default function PrivacyPolicyPage() {
  const policy = legalPolicies.privacy;

  return (
    <main id="main" className="py-12 sm:py-16">
      <Container className="max-w-4xl">
        <Breadcrumb
          items={[
            { name: "Home", href: "/" },
            { name: "Privacy Policy", href: "/privacy-policy" },
          ]}
        />

        <div className="mt-8 border-b border-line pb-6">
          <span className="text-xs font-semibold uppercase tracking-wider text-brand">Legal & Transparency</span>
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
