import type { Metadata } from "next";
import Link from "next/link";
import { Globe, MapPin, ArrowRight, ShieldCheck, Zap, Sparkles } from "lucide-react";
import { Container } from "@/components/common/Container";
import { Breadcrumb } from "@/components/common/Breadcrumb";
import { ButtonLink } from "@/components/common/Button";
import { CTASection } from "@/components/common/CTASection";
import { countriesList, citiesList, verifiedLocations } from "@/data/locations";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Global Restaurant POS & Management Locations | Recaho",
  description:
    "Explore Recaho's global deployment across 18+ countries and 300+ cities. Local tax compliance (UAE VAT, Saudi ZATCA, Mauritius MRA, India GST), offline billing, and aggregator sync.",
  path: "/locations",
  keywords: [
    "restaurant POS locations",
    "global restaurant billing software",
    "restaurant software Dubai",
    "restaurant management Saudi Arabia ZATCA",
    "restaurant POS Singapore",
    "restaurant software India",
  ],
});

export default function LocationsDirectoryPage() {
  return (
    <main id="main">
      <section className="relative overflow-hidden border-b border-line bg-gradient-to-b from-sand-100/70 via-sand-50/40 to-white py-12 sm:py-16">
        <Container>
          <Breadcrumb
            items={[
              { name: "Home", href: "/" },
              { name: "Locations", href: "/locations" },
            ]}
          />

          <div className="mt-8 max-w-3xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-brand/20 bg-brand/5 px-3 py-1 text-[0.75rem] font-semibold text-brand">
              <Globe className="size-3.5" aria-hidden />
              Global Hospitality Footprint
            </span>
            <h1 className="display-1 mt-4 text-ink">
              Restaurant POS & Operating Software, Localized Globally
            </h1>
            <p className="lede mt-4 text-body">
              Recaho powers 15,000+ dining rooms, cafés, bars, bakeries, and cloud kitchens across 18+ countries. Every location is pre-configured with local tax regulations, multi-currency support, and regional delivery integrations.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-4">
            {[
              { label: "Restaurants & Outlets", val: "15,000+" },
              { label: "Countries Deployed", val: "18+" },
              { label: "Cities & Territories", val: "300+" },
              { label: "Cloud Uptime", val: "99.998%" },
            ].map((stat) => (
              <div key={stat.label} className="rounded-[18px] border border-line bg-white p-5 shadow-xs">
                <p className="font-display text-2xl font-bold text-ink sm:text-3xl">{stat.val}</p>
                <p className="mt-1 text-xs font-medium text-muted">{stat.label}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* India */}
      <section className="border-b border-line py-14">
        <Container>
          <div className="grid items-center gap-8 rounded-[24px] border border-line bg-white p-7 shadow-xs lg:grid-cols-[1.25fr_1fr]">
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-brand/20 bg-brand/5 px-3 py-1 text-[0.72rem] font-semibold text-brand">
                <MapPin className="size-3.5" aria-hidden /> India
              </span>
              <h2 className="display-2 mt-4 text-ink">
                Restaurant Billing Software &amp; POS Across India
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-body">
                GST-compliant billing, offline-ready POS, Zomato, Swiggy and ONDC sync, and local
                onboarding teams in 60+ Indian cities — one platform from a single outlet to a
                national chain.
              </p>
              <div className="mt-6 flex flex-wrap items-center gap-3">
                <ButtonLink href="/locations/india">Explore the India page</ButtonLink>
                <Link
                  href="/book-demo?location=India"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-ink-700 hover:text-brand"
                >
                  Book a demo <ArrowRight className="size-4" aria-hidden />
                </Link>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              {[
                { name: "Mumbai", slug: "mumbai" },
                { name: "Delhi NCR", slug: "delhi" },
                { name: "Bengaluru", slug: "bengaluru" },
                { name: "Hyderabad", slug: "hyderabad" },
                { name: "Pune", slug: "pune" },
                { name: "Chennai", slug: "chennai" },
                { name: "Kolkata", slug: "kolkata" },
                { name: "Ahmedabad", slug: "ahmedabad" },
              ].map((city) => (
                <Link
                  key={city.slug}
                  href={`/locations/${city.slug}`}
                  className="flex items-center justify-between rounded-xl border border-line bg-sand/20 px-3.5 py-2.5 text-xs font-semibold text-ink-700 transition-colors hover:border-brand/40 hover:text-brand"
                >
                  {city.name}
                  <ArrowRight className="size-3" aria-hidden />
                </Link>
              ))}
            </div>
          </div>
        </Container>
      </section>

      {/* Countries Section */}
      <section className="py-16 sm:py-20">
        <Container>
          <div className="mb-10 max-w-2xl">
            <p className="font-display text-xs font-bold uppercase tracking-[0.1em] text-brand">
              International Markets
            </p>
            <h2 className="display-2 mt-2 text-ink">
              Country-Specific Restaurant Systems
            </h2>
            <p className="mt-3 text-sm text-body">
              Built for regional tax standards (UAE FTA, Saudi ZATCA Phase 2, Mauritius MRA EBS, UK HMRC, Singapore IRAS) with offline-resilient billing.
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {countriesList.map((country) => (
              <Link
                key={country.slug}
                href={`/locations/${country.slug}`}
                className="group relative flex flex-col justify-between rounded-[20px] border border-line bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:border-brand/40 hover:shadow-lg"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="grid size-10 place-items-center rounded-xl bg-sand text-xs font-bold text-ink-700">
                      {country.countryCode}
                    </span>
                    <span className="rounded-full bg-sand/60 px-2.5 py-0.5 text-[0.7rem] font-medium text-muted">
                      {country.currency}
                    </span>
                  </div>

                  <h3 className="mt-4 font-display text-lg font-bold text-ink transition-colors group-hover:text-brand">
                    {country.name}
                  </h3>

                  <p className="mt-2 text-xs leading-relaxed text-body line-clamp-2">
                    {country.heroSubheading}
                  </p>
                </div>

                <div className="mt-6 border-t border-line/60 pt-4">
                  <div className="flex items-center justify-between">
                    <span className="text-[0.72rem] font-medium text-muted">
                      {country.taxRule.split(" ")[0]} Compliant
                    </span>
                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-brand group-hover:translate-x-0.5 transition-transform">
                      Explore <ArrowRight className="size-3" aria-hidden />
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </Container>
      </section>

      {/* Cities Section */}
      <section className="border-t border-line bg-sand/20 py-16 sm:py-20">
        <Container>
          <div className="mb-10 max-w-2xl">
            <p className="font-display text-xs font-bold uppercase tracking-[0.1em] text-brand">
              City & Regional Hubs
            </p>
            <h2 className="display-2 mt-2 text-ink">
              Serving Restaurants in 60+ Major Cities
            </h2>
            <p className="mt-3 text-sm text-body">
              On-ground implementation, localized aggregator synchronization (Zomato, Swiggy, Talabat, Deliveroo), and hardware support.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
            {citiesList.map((city) => (
              <Link
                key={city.slug}
                href={`/locations/${city.slug}`}
                className="group flex items-center justify-between rounded-[16px] border border-line bg-white p-4 transition-all hover:border-brand/40 hover:shadow-xs"
              >
                <div className="flex items-center gap-3">
                  <div className="grid size-8 shrink-0 place-items-center rounded-lg bg-sand/60 text-muted group-hover:bg-brand/10 group-hover:text-brand">
                    <MapPin className="size-4" aria-hidden />
                  </div>
                  <div>
                    <p className="font-display text-sm font-bold text-ink transition-colors group-hover:text-brand">
                      {city.name}
                    </p>
                    <p className="text-[0.72rem] text-muted">{city.region}</p>
                  </div>
                </div>
                <ArrowRight className="size-3.5 text-muted transition-transform group-hover:translate-x-1 group-hover:text-brand" aria-hidden />
              </Link>
            ))}
          </div>
        </Container>
      </section>

      <CTASection
        heading="Don't see your city or country listed?"
        description="Recaho operates in over 300 cities worldwide. Speak with our international deployment team to set up your restaurant in any country."
        primaryLabel="Contact international team"
        primaryHref="/contact?topic=international"
      />
    </main>
  );
}
