import { Fragment } from "react";
import Link from "next/link";
import { ArrowUpRight, Facebook, Globe2, Instagram, Linkedin, Mail, MapPin, Phone, Youtube } from "lucide-react";
import { Logo } from "@/components/common/Logo";
import { footerColumns } from "@/data/navigation";
import { whereWeAreGlobal, whereWeAreIndia } from "@/data/locations";
import { site } from "@/lib/site";

const socialLinks = [
  { label: "LinkedIn", href: site.social.linkedin, Icon: Linkedin },
  { label: "Instagram", href: site.social.instagram, Icon: Instagram },
  { label: "Facebook", href: site.social.facebook, Icon: Facebook },
  { label: "YouTube", href: site.social.youtube, Icon: Youtube },
];

export function Footer() {
  return (
    <footer className="border-t border-line bg-sand">
      <div className="mx-auto w-full max-w-[1440px] px-5 py-14 sm:px-8">
        <div className="grid gap-10 lg:grid-cols-[1fr_2.7fr] lg:gap-14">
          <div>
            <Logo />
            <p className="mt-4 max-w-xs text-[0.88rem] leading-relaxed text-body">
              One system for every order, outlet, kitchen and shift. The restaurant operating platform built for
              restaurants, cafés, QSRs, bakeries and multi-outlet chains.
            </p>

            <div className="mt-5 flex flex-wrap gap-1.5">
              {["Cloud & offline billing", "18+ countries", "AWS-hosted"].map((badge) => (
                <span
                  key={badge}
                  className="rounded-full border border-line bg-white px-2.5 py-1 text-[0.68rem] font-medium text-ink-700"
                >
                  {badge}
                </span>
              ))}
            </div>

            <div className="mt-6 flex items-center gap-2">
              {socialLinks.map(({ label, href, Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Recaho on ${label}`}
                  className="grid size-9 place-items-center rounded-full border border-line bg-white text-ink-700 transition-colors hover:border-brand hover:text-brand"
                >
                  <Icon className="size-4" aria-hidden />
                </a>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 xl:grid-cols-6">
            {footerColumns.map((column) => (
              <div key={column.title}>
                <p className="font-display text-[0.78rem] font-bold uppercase tracking-[0.1em] text-ink">
                  {column.title}
                </p>
                <ul className="mt-3 space-y-1.5">
                  {column.links.map((link) => (
                    <li key={`${column.title}-${link.label}`}>
                      {link.external ? (
                        <a
                          href={link.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-start gap-1 text-[0.81rem] leading-snug text-body transition-colors hover:text-brand"
                        >
                          {link.label}
                          <ArrowUpRight className="mt-0.5 size-2.5 shrink-0 text-line-strong" aria-hidden />
                        </a>
                      ) : (
                        <Link
                          href={link.href}
                          className="text-[0.81rem] leading-snug text-body transition-colors hover:text-brand"
                        >
                          {link.label}
                        </Link>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-12 grid gap-px overflow-hidden rounded-[22px] border border-line bg-line sm:grid-cols-3">
          <div className="bg-white p-5">
            <p className="text-[0.66rem] font-semibold uppercase tracking-[0.12em] text-muted">Sales, demo & installation</p>
            <a href={`mailto:${site.email}`} className="mt-2 flex items-center gap-2 text-[0.84rem] font-medium text-ink hover:text-brand">
              <Mail className="size-3.5 text-brand" aria-hidden />
              {site.email}
            </a>
            {site.phones.slice(0, 2).map((phone) => (
              <a
                key={phone}
                href={`tel:${phone.replace(/\s/g, "")}`}
                className="mt-1.5 flex items-center gap-2 text-[0.84rem] text-body hover:text-brand"
              >
                <Phone className="size-3.5 text-brand" aria-hidden />
                {phone}
              </a>
            ))}
          </div>

          <div className="bg-white p-5">
            <p className="text-[0.66rem] font-semibold uppercase tracking-[0.12em] text-muted">Customer support</p>
            <p className="mt-2 text-[0.79rem] leading-relaxed text-body">
              Already on Recaho? Our support team works with your outlet every day.
            </p>
            <a
              href={`tel:${site.supportPhone}`}
              className="mt-1.5 flex items-center gap-2 text-[0.84rem] font-medium text-ink hover:text-brand"
            >
              <Phone className="size-3.5 text-brand" aria-hidden />
              {site.supportPhone}
            </a>
            <a href={`mailto:${site.supportEmail}`} className="mt-1.5 flex items-center gap-2 text-[0.84rem] text-body hover:text-brand">
              <Mail className="size-3.5 text-brand" aria-hidden />
              {site.supportEmail}
            </a>
          </div>

          <div className="bg-white p-5">
            <p className="text-[0.66rem] font-semibold uppercase tracking-[0.12em] text-muted">Visit us</p>
            <a
              href={site.address.mapUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 flex items-start gap-2 text-[0.81rem] leading-relaxed text-body hover:text-brand"
            >
              <MapPin className="mt-0.5 size-3.5 shrink-0 text-brand" aria-hidden />
              <span>
                {site.legalName}
                <br />
                {site.address.line1}, {site.address.line2}, {site.address.country}
              </span>
            </a>
            <p className="mt-2 text-[0.74rem] text-muted">Operating across 18+ countries · 300+ cities</p>
          </div>
        </div>

        {/* Where We Are Now — city and country directory, same order as recaho.com */}
        <section aria-labelledby="where-we-are" className="mt-10 border-t border-line pt-9">
          <h2
            id="where-we-are"
            className="flex items-center gap-2 font-display text-[1.05rem] font-bold text-ink"
          >
            <Globe2 className="size-4 text-brand" aria-hidden /> Where We Are Now
          </h2>

          <div className="mt-5 space-y-5">
            <div>
              <h3 className="font-display text-[0.78rem] font-bold uppercase tracking-[0.14em] text-ink">
                India <span aria-hidden>🇮🇳</span>
              </h3>
              <p className="mt-2 text-[0.78rem] leading-[1.9] text-body">
                {whereWeAreIndia.map((city, index) => (
                  <Fragment key={city.slug}>
                    <Link
                      href={`/locations/${city.slug}`}
                      className="transition-colors hover:text-brand hover:underline"
                    >
                      {city.label}
                    </Link>
                    {index < whereWeAreIndia.length - 1 ? (
                      <span aria-hidden className="mx-1.5 text-line-strong">
                        |
                      </span>
                    ) : null}
                  </Fragment>
                ))}
              </p>
            </div>

            <div>
              <h3 className="font-display text-[0.78rem] font-bold uppercase tracking-[0.14em] text-ink">
                Global <span aria-hidden>🌐</span>
              </h3>
              <p className="mt-2 text-[0.78rem] leading-[1.9] text-body">
                {whereWeAreGlobal.map((country, index) => (
                  <Fragment key={country.slug}>
                    <Link
                      href={`/locations/${country.slug}`}
                      className="transition-colors hover:text-brand hover:underline"
                    >
                      {country.label}
                    </Link>
                    {index < whereWeAreGlobal.length - 1 ? (
                      <span aria-hidden className="mx-1.5 text-line-strong">
                        |
                      </span>
                    ) : null}
                  </Fragment>
                ))}
              </p>
            </div>
          </div>
        </section>

        <div className="mt-8 flex flex-col gap-4 border-t border-line pt-6 text-[0.76rem] text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {site.legalName}. All rights reserved. Recaho is a registered brand of{" "}
            {site.legalName}.
          </p>
          <ul className="flex flex-wrap items-center gap-x-5 gap-y-2">
            {[
              { label: "Privacy policy", href: "/privacy-policy" },
              { label: "Terms of use", href: "/terms-and-conditions" },
              { label: "Refund policy", href: "/refund-policy" },
              { label: "Shipping policy", href: "/shipping-policy" },
              { label: "Sitemap", href: "/sitemap.xml" },
            ].map((link) => (
              <li key={link.label}>
                {link.href.startsWith("/") ? (
                  <Link href={link.href} className="transition-colors hover:text-brand">
                    {link.label}
                  </Link>
                ) : (
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="transition-colors hover:text-brand"
                  >
                    {link.label}
                  </a>
                )}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}
