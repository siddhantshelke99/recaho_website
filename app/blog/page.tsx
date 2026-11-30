import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Calendar, Clock, Sparkles } from "lucide-react";
import { Container } from "@/components/common/Container";
import { Breadcrumb } from "@/components/common/Breadcrumb";
import { CTASection } from "@/components/common/CTASection";
import { blogs, blogCategories } from "@/data/blogs";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Restaurant Management & POS Blog | Recaho",
  description:
    "Expert insights, guides, and trends for restaurant owners, café managers, and QSR chains. Explore best practices in billing, inventory, cloud kitchens, and restaurant tech.",
  path: "/blog",
  keywords: [
    "restaurant management blog",
    "restaurant POS guide",
    "cloud kitchen tips",
    "food cost reduction",
    "restaurant inventory control",
    "restaurant marketing strategies",
  ],
});

export default function BlogIndexPage() {
  const featuredBlog = blogs[0];
  const remainingBlogs = blogs.slice(1);

  return (
    <main id="main">
      <section className="relative overflow-hidden border-b border-line bg-gradient-to-b from-sand-100/60 via-sand-50/40 to-white py-12 sm:py-16">
        <Container>
          <Breadcrumb
            items={[
              { name: "Home", href: "/" },
              { name: "Blog", href: "/blog" },
            ]}
          />

          <div className="mt-8 max-w-3xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-brand/20 bg-brand/5 px-3 py-1 text-[0.75rem] font-semibold text-brand">
              <Sparkles className="size-3.5" aria-hidden />
              Recaho Knowledge Hub
            </span>
            <h1 className="display-1 mt-4 text-ink">
              Ideas, Strategies & Playbooks for Modern Restaurants
            </h1>
            <p className="lede mt-4 text-body">
              Explore 30+ practical guides on reducing food waste, optimizing kitchen prep, mastering POS compliance, and scaling multi-outlet hospitality brands.
            </p>
          </div>

          {/* Featured Post */}
          {featuredBlog && (
            <div className="mt-12 overflow-hidden rounded-[24px] border border-line bg-white shadow-sm transition-all hover:shadow-md md:grid md:grid-cols-2">
              <div className="relative aspect-[16/10] w-full md:aspect-auto md:h-full">
                <Image
                  src={featuredBlog.coverImage}
                  alt={featuredBlog.title}
                  fill
                  className="object-cover transition-transform duration-500 hover:scale-105"
                  sizes="(max-width: 768px) 100vw, 50vw"
                  priority
                />
              </div>
              <div className="flex flex-col justify-between p-7 sm:p-10">
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    {featuredBlog.categories.slice(0, 2).map((cat) => (
                      <span
                        key={cat}
                        className="rounded-full bg-sand px-3 py-1 text-[0.72rem] font-medium text-ink-700"
                      >
                        {cat}
                      </span>
                    ))}
                    <span className="flex items-center gap-1 text-[0.75rem] text-muted">
                      <Clock className="size-3" aria-hidden />
                      {featuredBlog.readTime}
                    </span>
                  </div>
                  <h2 className="mt-4 font-display text-2xl font-bold tracking-tight text-ink hover:text-brand sm:text-3xl">
                    <Link href={`/blog/${featuredBlog.slug}`}>
                      {featuredBlog.title}
                    </Link>
                  </h2>
                  <p className="mt-3 line-clamp-3 text-[0.92rem] leading-relaxed text-body">
                    {featuredBlog.description}
                  </p>
                </div>
                <div className="mt-6 flex items-center justify-between border-t border-line pt-6">
                  <div className="flex items-center gap-2 text-[0.8rem] text-muted">
                    <Calendar className="size-3.5" aria-hidden />
                    <span>{featuredBlog.publishedDate}</span>
                    <span>·</span>
                    <span>{featuredBlog.authorName}</span>
                  </div>
                  <Link
                    href={`/blog/${featuredBlog.slug}`}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand hover:underline"
                  >
                    Read article
                    <ArrowRight className="size-4" aria-hidden />
                  </Link>
                </div>
              </div>
            </div>
          )}
        </Container>
      </section>

      {/* Blog Grid */}
      <section className="py-16 sm:py-20">
        <Container>
          <div className="mb-8 flex flex-wrap items-center justify-between gap-4 border-b border-line pb-6">
            <div>
              <h2 className="font-display text-2xl font-bold text-ink">
                All Articles ({blogs.length})
              </h2>
              <p className="mt-1 text-sm text-muted">
                Curated insights by format, technology, and operations
              </p>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {blogCategories.slice(0, 6).map((category) => (
                <span
                  key={category}
                  className="rounded-full border border-line bg-sand/50 px-3 py-1 text-[0.75rem] font-medium text-ink-700 transition-colors hover:border-brand/40 hover:text-brand"
                >
                  {category}
                </span>
              ))}
            </div>
          </div>

          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {remainingBlogs.map((blog) => (
              <article
                key={blog.id}
                className="group flex flex-col justify-between overflow-hidden rounded-[20px] border border-line bg-white transition-all duration-300 hover:-translate-y-1 hover:border-brand/30 hover:shadow-lg"
              >
                <div>
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-sand">
                    <Image
                      src={blog.coverImage}
                      alt={blog.title}
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    />
                  </div>
                  <div className="p-6">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="rounded-full bg-sand px-2.5 py-0.5 text-[0.7rem] font-medium text-ink-700">
                        {blog.categories[0] || "Hospitality"}
                      </span>
                      <span className="flex items-center gap-1 text-[0.72rem] text-muted">
                        <Clock className="size-3" aria-hidden />
                        {blog.readTime}
                      </span>
                    </div>
                    <h3 className="mt-3 font-display text-[1.12rem] font-bold leading-snug text-ink transition-colors group-hover:text-brand">
                      <Link href={`/blog/${blog.slug}`}>
                        {blog.title}
                      </Link>
                    </h3>
                    <p className="mt-2.5 line-clamp-2 text-[0.84rem] leading-relaxed text-body">
                      {blog.description}
                    </p>
                  </div>
                </div>

                <div className="border-t border-line/80 px-6 py-4">
                  <div className="flex items-center justify-between text-[0.76rem] text-muted">
                    <span>{blog.publishedDate}</span>
                    <span className="inline-flex items-center gap-1 font-semibold text-brand group-hover:underline">
                      Read <ArrowRight className="size-3" aria-hidden />
                    </span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </Container>
      </section>

      <CTASection
        heading="Ready to transform your restaurant operations?"
        description="Book a personalised 30-minute demonstration with our hospitality specialists. See how Recaho connects billing, inventory, and online orders."
        primaryLabel="Book a free demo"
        primaryHref="/book-demo"
      />
    </main>
  );
}
