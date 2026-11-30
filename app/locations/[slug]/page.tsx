import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import {
  MapPin,
  Check,
  ArrowRight,
  Receipt,
  Truck,
  CreditCard,
  WifiOff,
  Sparkles,
  ShieldCheck,
} from "lucide-react";
import { Container } from "@/components/common/Container";
import { Breadcrumb } from "@/components/common/Breadcrumb";
import { ButtonLink } from "@/components/common/Button";
import { CTASection } from "@/components/common/CTASection";
import { JsonLd } from "@/components/common/JsonLd";
import {
  verifiedLocations,
  getLocationBySlug,
  getNearbyLocations,
  type LocationInfo,
} from "@/data/locations";
import {
  billingIntro,
  billingDefinition,
  billingChallenges,
  platformModules,
  restaurantFormats,
  comparisonRows,
  plans,
  billingFaqs,
} from "@/data/location-content";
import { verifiedBrands } from "@/data/customers";
import { buildMetadata, breadcrumbSchema, softwareApplicationSchema } from "@/lib/seo";
import { site, stats } from "@/lib/site";

type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  return verifiedLocations.map((loc) => ({ slug: loc.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const loc = getLocationBySlug(slug);

  if (!loc) {
    return { title: "Location Not Found" };
  }

  return buildMetadata({
    // One title pattern for every city and country page, with only the place name changing.
    title: `Restaurant Billing Software & POS in ${loc.name} | All-in-One Management System`,
    description: loc.description,
    path: `/locations/${loc.slug}`,
    keywords: [
      `restaurant billing software in ${loc.name}`,
      `restaurant management software in ${loc.name}`,
      `restaurant POS software ${loc.name}`,
      `restaurant billing system ${loc.name}`,
      `${loc.name} restaurant software`,
      `cloud kitchen POS ${loc.name}`,
      `${loc.country} restaurant POS`,
    ],
  });
}

/** Customer records use short country names (UAE, UK) that differ from location names. */
const countryAliases: Record<string, string[]> = {
  "United Arab Emirates": ["United Arab Emirates", "UAE"],
  UAE: ["UAE", "United Arab Emirates"],
  "United Kingdom": ["United Kingdom", "UK"],
  UK: ["UK", "United Kingdom"],
  "South Africa": ["South Africa", "South-Africa"],
};

function normalize(value: string) {
  return value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim();
}

function matchesPlace(value: string, place: string) {
  const v = normalize(value);
  const p = normalize(place);
  if (!v || !p) return false;
  return v === p || v.startsWith(p) || p.startsWith(v) || v.includes(p);
}

/** Real Recaho brands published for this city, then the wider country. */
function brandsFor(loc: LocationInfo) {
  const countries = countryAliases[loc.country] ?? [loc.country];
  const inCity = verifiedBrands.filter((brand) => matchesPlace(brand.city, loc.name));
  const inCountry = verifiedBrands.filter(
    (brand) =>
      countries.some((country) => normalize(brand.country) === normalize(country)) &&
      !inCity.includes(brand),
  );
  return [...inCity, ...inCountry].slice(0, 8);
}

export default async function LocationDetailPage({ params }: Props) {
  const { slug } = await params;
  const loc = getLocationBySlug(slug);

  if (!loc) {
    notFound();
  }

  const nearby = getNearbyLocations(loc.slug, 6);
  const brands = brandsFor(loc);
  const faqs = [...loc.faqs, ...billingFaqs];

  const localBusinessSchema = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: `Recaho Restaurant POS Software — ${loc.name}`,
    description: loc.description,
    url: `${site.url}/locations/${loc.slug}`,
    telephone: site.phones[0],
    email: site.email,
    priceRange: "$$",
    address: {
      "@type": "PostalAddress",
      addressLocality: loc.name,
      addressRegion: loc.region,
      addressCountry: loc.countryCode,
    },
    areaServed: {
      "@type": "Place",
      name: `${loc.name}, ${loc.country}`,
    },
  };

  const softwareSchema = softwareApplicationSchema({
    name: `Recaho Restaurant POS — ${loc.name}`,
    description: loc.description,
    url: `${site.url}/locations/${loc.slug}`,
  });

  const breadcrumbData = breadcrumbSchema([
    { name: "Home", href: "/" },
    { name: "Locations", href: "/locations" },
    { name: loc.name, href: `/locations/${loc.slug}` },
  ]);

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: { "@type": "Answer", text: faq.answer },
    })),
  };

  return (
    <main id="main">
      <JsonLd data={[localBusinessSchema, softwareSchema, breadcrumbData, faqSchema]} />

      {/* Hero */}
      <section className="relative overflow-hidden border-b border-line bg-gradient-to-b from-sand-100/70 via-sand-50/40 to-white py-12 sm:py-16 lg:py-20">
        <Container>
          <Breadcrumb
            items={[
              { name: "Home", href: "/" },
              { name: "Locations", href: "/locations" },
              { name: loc.name, href: `/locations/${loc.slug}` },
            ]}
          />

          <div className="mt-8 max-w-3xl">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-brand/20 bg-brand/5 px-3 py-1 text-[0.75rem] font-semibold text-brand">
                <MapPin className="size-3.5" aria-hidden />
                {loc.name}, {loc.country}
              </span>
              <span className="rounded-full border border-line bg-white px-2.5 py-0.5 text-[0.72rem] font-medium text-ink-700">
                Currency: {loc.currency}
              </span>
              <span className="rounded-full border border-line bg-white px-2.5 py-0.5 text-[0.72rem] font-medium text-ink-700">
                {loc.taxRule.split(" ")[0]} Ready
              </span>
            </div>

            <h1 className="display-1 mt-4 text-ink">{loc.heroHeading}</h1>

            <p className="lede mt-4 text-body">{loc.heroSubheading}</p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <ButtonLink href={`/book-demo?location=${encodeURIComponent(loc.name)}`}>
                Book a demo in {loc.name}
              </ButtonLink>
              <Link
                href="/products"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-ink-700 hover:text-brand"
              >
                Explore all modules <ArrowRight className="size-4" aria-hidden />
              </Link>
            </div>

            <div className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-4">
              {[
                { label: "Offline Mode", desc: "Zero downtime billing" },
                { label: "Local Compliance", desc: loc.taxRule.split(" ")[0] },
                { label: "Online Sync", desc: loc.aggregators[0] || "Aggregators" },
                { label: "Live Setup", desc: "24–48h Go-live" },
              ].map((badge) => (
                <div key={badge.label} className="rounded-xl border border-line bg-white/80 p-3.5 backdrop-blur-xs">
                  <p className="font-display text-xs font-bold text-ink">{badge.label}</p>
                  <p className="mt-0.5 text-[0.7rem] text-muted">{badge.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </Container>
      </section>

      {/* Platform reach */}
      <section className="border-b border-line bg-white py-10">
        <Container>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {stats.map((stat) => (
              <div key={stat.label}>
                <p className="font-display text-2xl font-bold text-ink sm:text-3xl">{stat.value}</p>
                <p className="mt-1 text-xs font-medium text-muted">{stat.label}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* What is restaurant billing software */}
      <section className="py-16 sm:py-20">
        <Container>
          <div className="max-w-2xl">
            <p className="font-display text-xs font-bold uppercase tracking-[0.1em] text-brand">
              The Basics
            </p>
            <h2 className="display-2 mt-2 text-ink">What Is Restaurant Billing Software?</h2>
            <p className="mt-3 text-sm leading-relaxed text-body">{billingIntro}</p>
          </div>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {billingDefinition.map((item) => (
              <div key={item.label} className="rounded-[20px] border border-line bg-white p-6 shadow-xs">
                <p className="font-display text-sm font-bold text-ink">{item.label}</p>
                <p className="mt-2 text-xs leading-relaxed text-body">{item.body}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Challenges */}
      <section className="border-t border-line bg-sand/20 py-16 sm:py-20">
        <Container>
          <div className="max-w-2xl">
            <p className="font-display text-xs font-bold uppercase tracking-[0.1em] text-brand">
              Common Challenges
            </p>
            <h2 className="display-2 mt-2 text-ink">
              Why Restaurants in {loc.name} Need Recaho
            </h2>
            <p className="mt-3 text-sm text-body">
              Before adding features, it helps to look at what actually slows a restaurant down every
              shift — and how the right billing system removes each bottleneck in {loc.name}.
            </p>
          </div>

          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {billingChallenges.map((challenge) => (
              <div key={challenge.title} className="rounded-[18px] border border-line bg-white p-5 shadow-xs">
                <p className="font-display text-sm font-bold text-ink">{challenge.title}</p>
                <p className="mt-2 text-xs leading-relaxed text-body">{challenge.body}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Modules */}
      <section className="border-t border-line py-16 sm:py-20">
        <Container>
          <div className="max-w-2xl">
            <p className="font-display text-xs font-bold uppercase tracking-[0.1em] text-brand">
              Complete Ecosystem
            </p>
            <h2 className="display-2 mt-2 text-ink">
              One Platform for Every Part of Your Restaurant in {loc.name}
            </h2>
            <p className="mt-3 text-sm text-body">
              Six interconnected modules cover every aspect of running a restaurant — from AI insights
              to hardware — configured for {loc.currency} billing and {loc.taxRule.split(" ")[0]}.
            </p>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {platformModules.map((module) => (
              <div key={module.title} className="rounded-[20px] border border-line bg-white p-6 shadow-xs">
                <h3 className="font-display text-base font-bold text-ink">{module.title}</h3>
                <p className="mt-1.5 text-xs leading-relaxed text-body">{module.body}</p>
                <ul className="mt-4 space-y-2">
                  {module.items.map((item) => (
                    <li key={item.name} className="flex items-start gap-2 text-xs text-body">
                      <Check className="mt-0.5 size-3.5 shrink-0 text-brand" aria-hidden />
                      <span>
                        <span className="font-semibold text-ink-700">{item.name}</span>
                        <span className="text-muted"> — {item.note}</span>
                      </span>
                    </li>
                  ))}
                </ul>
                <Link
                  href={module.href}
                  className="mt-5 inline-flex items-center gap-1 text-xs font-semibold text-brand hover:underline"
                >
                  Explore module <ArrowRight className="size-3" aria-hidden />
                </Link>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Localized pillars */}
      <section className="border-t border-line bg-sand/20 py-16 sm:py-20">
        <Container>
          <div className="max-w-2xl">
            <p className="font-display text-xs font-bold uppercase tracking-[0.1em] text-brand">
              Localized Platform
            </p>
            <h2 className="display-2 mt-2 text-ink">
              Engineered for the Hospitality Market in {loc.name}
            </h2>
            <p className="mt-3 text-sm text-body">
              Everything required to run food operations smoothly in {loc.name}, from automated local
              tax filings to direct integration with regional delivery partners.
            </p>
          </div>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            <div className="rounded-[20px] border border-line bg-white p-6 shadow-xs">
              <div className="grid size-10 place-items-center rounded-xl bg-brand/10 text-brand">
                <Receipt className="size-5" aria-hidden />
              </div>
              <h3 className="mt-4 font-display text-base font-bold text-ink">Tax & Compliance</h3>
              <p className="mt-2 text-xs leading-relaxed text-body">
                {loc.taxRule}. Automatic item-wise tax computation, compliant QR receipts, and one-click
                audit exports.
              </p>
            </div>

            <div className="rounded-[20px] border border-line bg-white p-6 shadow-xs">
              <div className="grid size-10 place-items-center rounded-xl bg-sand text-ink-700">
                <Truck className="size-5" aria-hidden />
              </div>
              <h3 className="mt-4 font-display text-base font-bold text-ink">Delivery Aggregators</h3>
              <p className="mt-2 text-xs leading-relaxed text-body">
                Live sync with {loc.aggregators.slice(0, 3).join(", ")}. Orders land straight onto kitchen
                display screens without extra tablets.
              </p>
            </div>

            <div className="rounded-[20px] border border-line bg-white p-6 shadow-xs">
              <div className="grid size-10 place-items-center rounded-xl bg-sand text-ink-700">
                <CreditCard className="size-5" aria-hidden />
              </div>
              <h3 className="mt-4 font-display text-base font-bold text-ink">Payments & Currency</h3>
              <p className="mt-2 text-xs leading-relaxed text-body">
                Native {loc.currency} billing supporting {loc.paymentGateways.slice(0, 2).join(", ")},
                contactless QR cards, and split tender.
              </p>
            </div>

            <div className="rounded-[20px] border border-line bg-white p-6 shadow-xs">
              <div className="grid size-10 place-items-center rounded-xl bg-sand text-ink-700">
                <WifiOff className="size-5" aria-hidden />
              </div>
              <h3 className="mt-4 font-display text-base font-bold text-ink">Offline Billing</h3>
              <p className="mt-2 text-xs leading-relaxed text-body">
                Punch orders, print kitchen KOTs, and tender payments without internet. Syncs
                automatically to cloud when back online.
              </p>
            </div>
          </div>
        </Container>
      </section>

      {/* Formats */}
      <section className="border-t border-line py-16 sm:py-20">
        <Container>
          <div className="max-w-2xl">
            <p className="font-display text-xs font-bold uppercase tracking-[0.1em] text-brand">
              Built For Everyone
            </p>
            <h2 className="display-2 mt-2 text-ink">
              Tailored for Every Food Concept in {loc.name}
            </h2>
            <p className="mt-3 text-sm text-body">
              Whether you run a single café or a chain of 100 outlets, a high-volume quick service counter
              or a multi-brand cloud kitchen, Recaho adapts to your format.
            </p>
          </div>

          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {restaurantFormats.map((format) => (
              <div key={format.name} className="rounded-[18px] border border-line bg-white p-5 shadow-xs">
                <p className="font-display text-sm font-bold text-ink">{format.name}</p>
                <p className="mt-1.5 text-xs leading-relaxed text-body">{format.body}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Comparison */}
      <section className="border-t border-line bg-sand/20 py-16 sm:py-20">
        <Container>
          <div className="max-w-2xl">
            <p className="font-display text-xs font-bold uppercase tracking-[0.1em] text-brand">
              See the Difference
            </p>
            <h2 className="display-2 mt-2 text-ink">
              Traditional Billing Software vs Recaho in {loc.name}
            </h2>
            <p className="mt-3 text-sm text-body">
              A side-by-side look at how a traditional, offline-only billing setup compares with Recaho&apos;s
              cloud restaurant billing software.
            </p>
          </div>

          <div className="mt-10 overflow-x-auto rounded-[20px] border border-line bg-white shadow-xs">
            <table className="w-full min-w-[42rem] border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-line bg-sand/40">
                  <th scope="col" className="px-5 py-3.5 font-display text-xs font-bold uppercase tracking-[0.08em] text-ink">
                    Capability
                  </th>
                  <th scope="col" className="px-5 py-3.5 font-display text-xs font-bold uppercase tracking-[0.08em] text-muted">
                    Traditional Billing Software
                  </th>
                  <th scope="col" className="px-5 py-3.5 font-display text-xs font-bold uppercase tracking-[0.08em] text-brand">
                    Recaho Restaurant Billing Software
                  </th>
                </tr>
              </thead>
              <tbody>
                {comparisonRows.map((row) => (
                  <tr key={row.capability} className="border-b border-line/60 last:border-0">
                    <th scope="row" className="px-5 py-3.5 text-xs font-semibold text-ink">
                      {row.capability}
                    </th>
                    <td className="px-5 py-3.5 text-xs text-muted">{row.traditional}</td>
                    <td className="px-5 py-3.5 text-xs font-medium text-body">{row.recaho}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Container>
      </section>

      {/* Plans */}
      <section className="border-t border-line py-16 sm:py-20">
        <Container>
          <div className="max-w-2xl">
            <p className="font-display text-xs font-bold uppercase tracking-[0.1em] text-brand">
              Pricing
            </p>
            <h2 className="display-2 mt-2 text-ink">Recaho Plans for {loc.name}</h2>
            <p className="mt-3 text-sm text-body">
              Choose the plan that fits your restaurant&apos;s stage. Start simple, scale when ready — the
              Recaho team confirms the plan for your outlets and users during the demo.
            </p>
          </div>

          <div className="mt-10 grid gap-6 lg:grid-cols-2">
            {plans.map((plan) => (
              <div
                key={plan.name}
                className={`relative rounded-[22px] border p-7 shadow-xs ${
                  plan.popular ? "border-brand/40 bg-white" : "border-line bg-white"
                }`}
              >
                {plan.popular ? (
                  <span className="absolute right-6 top-6 rounded-full bg-brand px-3 py-1 text-[0.68rem] font-semibold text-white">
                    Most popular
                  </span>
                ) : null}
                <p className="font-display text-xl font-bold text-ink">{plan.name}</p>
                <p className="mt-1 text-xs font-medium text-brand">{plan.audience}</p>
                <p className="mt-3 text-sm leading-relaxed text-body">{plan.body}</p>

                <ul className="mt-6 grid gap-2 sm:grid-cols-2">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-2 text-xs text-body">
                      <Check className="mt-0.5 size-3.5 shrink-0 text-brand" aria-hidden />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-7">
                  <ButtonLink
                    href={`/book-demo?plan=${encodeURIComponent(plan.name)}&location=${encodeURIComponent(
                      loc.name,
                    )}`}
                    variant={plan.popular ? "primary" : "secondary"}
                  >
                    {plan.popular ? "Upgrade to Pro" : "Start with Standard"}
                  </ButtonLink>
                </div>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Customers */}
      {brands.length > 0 ? (
        <section className="border-t border-line bg-sand/20 py-16 sm:py-20">
          <Container>
            <div className="max-w-2xl">
              <p className="font-display text-xs font-bold uppercase tracking-[0.1em] text-brand">
                Our Customers
              </p>
              <h2 className="display-2 mt-2 text-ink">
                Restaurants Running on Recaho in {loc.name}
              </h2>
              <p className="mt-3 text-sm text-body">
                Real brands using Recaho for billing, inventory and operations around {loc.name}.
              </p>
            </div>

            <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {brands.map((brand) => (
                <div key={`${brand.name}-${brand.city}`} className="rounded-[18px] border border-line bg-white p-5 shadow-xs">
                  <p className="font-display text-sm font-bold text-ink">{brand.name}</p>
                  <p className="mt-1 text-[0.72rem] text-muted">{brand.city}</p>
                  <p className="mt-2 text-xs text-body">{brand.caption || brand.genre}</p>
                </div>
              ))}
            </div>

            <Link
              href="/customers"
              className="mt-8 inline-flex items-center gap-1.5 text-sm font-semibold text-brand hover:underline"
            >
              See customer stories <ArrowRight className="size-4" aria-hidden />
            </Link>
          </Container>
        </section>
      ) : null}

      {/* FAQs */}
      <section className="border-t border-line py-16 sm:py-20">
        <Container className="max-w-4xl">
          <div className="text-center">
            <p className="font-display text-xs font-bold uppercase tracking-[0.1em] text-brand">
              Got Questions?
            </p>
            <h2 className="display-2 mt-2 text-ink">
              Frequently Asked Questions in {loc.name}
            </h2>
            <p className="mt-2 text-sm text-body">
              Key considerations for hospitality operators choosing a POS in {loc.name}.
            </p>
          </div>

          <div className="mt-10 divide-y divide-line rounded-[20px] border border-line bg-white shadow-xs">
            {faqs.map((faq, idx) => (
              <div key={`${faq.question}-${idx}`} className="p-6 sm:p-7">
                <h3 className="font-display text-base font-bold text-ink">{faq.question}</h3>
                <p className="mt-2.5 text-sm leading-relaxed text-body">{faq.answer}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Trust strip */}
      <section className="border-t border-line bg-sand/30 py-10">
        <Container>
          <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-3 text-center text-xs font-medium text-muted">
            <span className="inline-flex items-center gap-1.5">
              <ShieldCheck className="size-4 text-brand" aria-hidden /> VAPT certified platform
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Sparkles className="size-4 text-brand" aria-hidden /> AI insights with Recaho Mind
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Check className="size-4 text-brand" aria-hidden /> 50+ integrations
            </span>
          </div>
        </Container>
      </section>

      {/* Nearby locations */}
      {nearby.length > 0 && (
        <section className="border-t border-line bg-sand/30 py-14">
          <Container>
            <div className="flex items-center justify-between">
              <div>
                <h3 className="font-display text-lg font-bold text-ink">Nearby & Related Locations</h3>
                <p className="text-xs text-muted">
                  Explore other markets where Recaho is actively deployed
                </p>
              </div>
              <Link href="/locations" className="text-xs font-semibold text-brand hover:underline">
                View all locations →
              </Link>
            </div>

            <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
              {nearby.map((n) => (
                <Link
                  key={n.slug}
                  href={`/locations/${n.slug}`}
                  className="rounded-xl border border-line bg-white p-3 text-center transition-all hover:border-brand/40 hover:shadow-xs"
                >
                  <p className="font-display text-xs font-bold text-ink hover:text-brand">{n.name}</p>
                  <p className="mt-0.5 text-[0.68rem] text-muted">{n.country}</p>
                </Link>
              ))}
            </div>
          </Container>
        </section>
      )}

      <CTASection
        heading={`Scale your restaurant business in ${loc.name}`}
        description={`Schedule a personalized live demo mapped to your restaurant format and location in ${loc.name}. Onboarding completed in 24–48 hours.`}
        primaryLabel={`Book a demo in ${loc.name}`}
        primaryHref={`/book-demo?location=${encodeURIComponent(loc.name)}`}
      />
    </main>
  );
}
