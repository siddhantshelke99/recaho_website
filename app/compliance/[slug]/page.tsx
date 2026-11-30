import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ShieldCheck, CheckCircle2, ArrowRight, FileText, Lock, RefreshCw } from "lucide-react";
import { Container } from "@/components/common/Container";
import { Breadcrumb } from "@/components/common/Breadcrumb";
import { ButtonLink } from "@/components/common/Button";
import { CTASection } from "@/components/common/CTASection";
import { JsonLd } from "@/components/common/JsonLd";
import { complianceModules, getComplianceModule } from "@/data/compliance";
import { buildMetadata, breadcrumbSchema, softwareApplicationSchema } from "@/lib/seo";

type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  return complianceModules.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const module = getComplianceModule(slug);

  if (!module) {
    return { title: "Compliance Guide Not Found" };
  }

  return buildMetadata({
    title: `${module.title} | Recaho POS`,
    description: module.metaDescription,
    path: `/compliance/${module.slug}`,
    keywords: [
      module.authority,
      `${module.country} restaurant POS compliance`,
      "e-invoicing restaurant software",
      "tax compliant POS billing",
    ],
  });
}

export default async function ComplianceDetailPage({ params }: Props) {
  const { slug } = await params;
  const module = getComplianceModule(slug);

  if (!module) {
    notFound();
  }

  const breadcrumbData = breadcrumbSchema([
    { name: "Home", href: "/" },
    { name: "Compliance", href: "/integrations" },
    { name: module.shortTitle, href: `/compliance/${module.slug}` },
  ]);

  const softwareSchema = softwareApplicationSchema({
    name: `Recaho — ${module.shortTitle}`,
    description: module.metaDescription,
    url: `https://www.recaho.com/compliance/${module.slug}`,
  });

  return (
    <main id="main">
      <JsonLd data={breadcrumbData} />
      <JsonLd data={softwareSchema} />

      {/* Hero */}
      <section className="relative overflow-hidden border-b border-line bg-gradient-to-b from-sand-100/70 via-sand-50/40 to-white py-12 sm:py-16 lg:py-20">
        <Container>
          <Breadcrumb
            items={[
              { name: "Home", href: "/" },
              { name: "Compliance", href: "/integrations" },
              { name: module.shortTitle, href: `/compliance/${module.slug}` },
            ]}
          />

          <div className="mt-8 max-w-3xl">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-600/20 bg-emerald-50 px-3 py-1 text-[0.75rem] font-semibold text-emerald-700">
                <ShieldCheck className="size-3.5" aria-hidden />
                Certified Tax Compliance · {module.country}
              </span>
              <span className="rounded-full border border-line bg-white px-2.5 py-0.5 text-[0.72rem] font-medium text-ink-700">
                {module.authority}
              </span>
            </div>

            <h1 className="display-1 mt-4 text-ink">
              {module.title}
            </h1>

            <p className="lede mt-4 text-body">
              {module.tagline}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <ButtonLink href={`/book-demo?compliance=${encodeURIComponent(module.shortTitle)}`}>
                Book a compliance demo
              </ButtonLink>
              <Link
                href="/contact?topic=compliance"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-ink-700 hover:text-brand"
              >
                Talk to compliance expert <ArrowRight className="size-4" aria-hidden />
              </Link>
            </div>
          </div>
        </Container>
      </section>

      {/* Feature Capabilities */}
      <section className="py-16 sm:py-20">
        <Container>
          <div className="max-w-2xl">
            <p className="font-display text-xs font-bold uppercase tracking-[0.1em] text-brand">
              Regulatory Specifications
            </p>
            <h2 className="display-2 mt-2 text-ink">
              Full Spectrum Compliance & Technical Capabilities
            </h2>
            <p className="mt-3 text-sm text-body">
              Designed from the ground up to satisfy all mandatory digital invoice requirements, QR specifications, and audit logging.
            </p>
          </div>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {module.features.map((feature, idx) => (
              <div
                key={idx}
                className="rounded-[22px] border border-line bg-white p-7 shadow-xs transition-all hover:border-brand/40 hover:shadow-md"
              >
                <div className="grid size-10 place-items-center rounded-xl bg-emerald-50 text-emerald-700">
                  <CheckCircle2 className="size-5" aria-hidden />
                </div>
                <h3 className="mt-4 font-display text-base font-bold text-ink">
                  {feature.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-body">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>

          {/* Compliance Assurance Box */}
          <div className="mt-14 rounded-[24px] border border-emerald-200 bg-emerald-50/50 p-8 sm:p-10">
            <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
              <div>
                <h3 className="font-display text-xl font-bold text-emerald-950">
                  100% Audit-Ready & Penalty Protected
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-emerald-900 max-w-xl">
                  Recaho continuously updates invoice schemas, cryptographic key formats, and API connections whenever {module.authority} releases new regulatory mandates, keeping your restaurant safe from fines.
                </p>
              </div>
              <ButtonLink href={`/book-demo?compliance=${encodeURIComponent(module.shortTitle)}`}>
                Schedule a consultation
              </ButtonLink>
            </div>
          </div>
        </Container>
      </section>

      <CTASection
        heading={`Ensure your restaurant is compliant in ${module.country}`}
        description={`Speak with our technical tax specialists. We demonstrate live XML clearance, QR invoice verification, and audit logging.`}
        primaryLabel="Book a demo"
        primaryHref={`/book-demo?compliance=${encodeURIComponent(module.shortTitle)}`}
      />
    </main>
  );
}
