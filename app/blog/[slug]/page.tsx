import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, ArrowRight, Calendar, Clock, Share2, User } from "lucide-react";
import { Container } from "@/components/common/Container";
import { Breadcrumb } from "@/components/common/Breadcrumb";
import { CTASection } from "@/components/common/CTASection";
import { JsonLd } from "@/components/common/JsonLd";
import { blogs, getBlogBySlug, getRelatedBlogs } from "@/data/blogs";
import { buildMetadata, breadcrumbSchema } from "@/lib/seo";
import { site } from "@/lib/site";

type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  return blogs.map((b) => ({ slug: b.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const blog = getBlogBySlug(slug);

  if (!blog) {
    return { title: "Blog Not Found" };
  }

  return buildMetadata({
    title: `${blog.title} | Recaho Blog`,
    description: blog.description,
    path: `/blog/${blog.slug}`,
    keywords: [...blog.categories, "restaurant software", "restaurant POS", "Recaho"],
    ogType: "article",
  });
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const blog = getBlogBySlug(slug);

  if (!blog) {
    notFound();
  }

  const related = getRelatedBlogs(blog.slug, 3);

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: blog.title,
    description: blog.description,
    image: [blog.coverImage],
    datePublished: blog.createdAt,
    dateModified: blog.createdAt,
    author: {
      "@type": "Person",
      name: blog.authorName,
    },
    publisher: {
      "@type": "Organization",
      name: site.name,
      logo: {
        "@type": "ImageObject",
        url: `${site.url}/logos/recaho-logo.png`,
      },
    },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": `${site.url}/blog/${blog.slug}`,
    },
  };

  const breadcrumbData = breadcrumbSchema([
    { name: "Home", href: "/" },
    { name: "Blog", href: "/blog" },
    { name: blog.title, href: `/blog/${blog.slug}` },
  ]);

  return (
    <main id="main">
      <JsonLd data={articleSchema} />
      <JsonLd data={breadcrumbData} />

      <article className="py-10 sm:py-14">
        <Container className="max-w-4xl">
          <div className="mb-6">
            <Breadcrumb
              items={[
                { name: "Home", href: "/" },
                { name: "Blog", href: "/blog" },
                { name: blog.title, href: `/blog/${blog.slug}` },
              ]}
            />
          </div>

          <Link
            href="/blog"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-muted transition-colors hover:text-brand"
          >
            <ArrowLeft className="size-3.5" aria-hidden />
            Back to all articles
          </Link>

          <header className="mt-6">
            <div className="flex flex-wrap items-center gap-2">
              {blog.categories.map((c) => (
                <span
                  key={c}
                  className="rounded-full bg-brand/10 px-3 py-1 text-[0.72rem] font-semibold text-brand"
                >
                  {c}
                </span>
              ))}
              <span className="flex items-center gap-1 text-[0.76rem] text-muted">
                <Clock className="size-3.5" aria-hidden />
                {blog.readTime}
              </span>
            </div>

            <h1 className="display-1 mt-4 text-ink">
              {blog.title}
            </h1>

            <p className="lede mt-4 text-body">
              {blog.description}
            </p>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-y border-line py-4 text-sm text-muted">
              <div className="flex items-center gap-3">
                <div className="grid size-9 place-items-center rounded-full bg-sand text-ink">
                  <User className="size-4" aria-hidden />
                </div>
                <div>
                  <p className="font-semibold text-ink">{blog.authorName}</p>
                  <p className="flex items-center gap-1.5 text-xs">
                    <Calendar className="size-3" aria-hidden />
                    {blog.publishedDate}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2 text-xs">
                <span className="rounded-full border border-line bg-sand/40 px-3 py-1 font-medium text-ink-700">
                  Verified Insights
                </span>
              </div>
            </div>
          </header>

          {/* Hero Image */}
          {blog.coverImage && (
            <div className="relative mt-8 aspect-[16/9] w-full overflow-hidden rounded-[24px] border border-line bg-sand shadow-sm">
              <Image
                src={blog.coverImage}
                alt={blog.title}
                fill
                className="object-cover"
                sizes="(max-width: 896px) 100vw, 896px"
                priority
              />
            </div>
          )}

          {/* Blog Content */}
          <div className="mt-10">
            <div
              className="prose prose-lg max-w-none prose-headings:font-display prose-headings:font-bold prose-headings:tracking-tight prose-headings:text-ink prose-h2:mt-10 prose-h2:text-2xl prose-h3:mt-8 prose-h3:text-xl prose-p:leading-relaxed prose-p:text-body prose-li:text-body prose-a:font-medium prose-a:text-brand prose-a:underline hover:prose-a:text-brand-600 prose-strong:text-ink"
              dangerouslySetInnerHTML={{ __html: blog.content }}
            />
          </div>

          {/* Article Footer & Author Info */}
          <div className="mt-14 rounded-[20px] border border-line bg-sand/30 p-8 sm:p-10">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="font-display text-lg font-bold text-ink">Written by {blog.authorName}</p>
                <p className="mt-1 text-sm text-body">
                  Published on {site.name} — the AI-powered restaurant management platform trusted by 15,000+ businesses globally.
                </p>
              </div>
              <Link
                href="/book-demo"
                className="inline-flex shrink-0 items-center justify-center rounded-full bg-brand px-6 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-brand-600"
              >
                Experience Recaho
              </Link>
            </div>
          </div>
        </Container>
      </article>

      {/* Related Posts */}
      {related.length > 0 && (
        <section className="border-t border-line bg-sand/20 py-16">
          <Container>
            <div className="mb-8 flex items-center justify-between">
              <div>
                <h2 className="font-display text-2xl font-bold text-ink">
                  Related Guides & Articles
                </h2>
                <p className="mt-1 text-sm text-muted">
                  More insights for modern restaurant operators
                </p>
              </div>
              <Link
                href="/blog"
                className="hidden items-center gap-1 text-sm font-semibold text-brand hover:underline sm:inline-flex"
              >
                View all <ArrowRight className="size-4" aria-hidden />
              </Link>
            </div>

            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((item) => (
                <article
                  key={item.id}
                  className="group flex flex-col justify-between overflow-hidden rounded-[18px] border border-line bg-white transition-all hover:border-brand/30 hover:shadow-md"
                >
                  <div>
                    <div className="relative aspect-[16/10] w-full overflow-hidden bg-sand">
                      <Image
                        src={item.coverImage}
                        alt={item.title}
                        fill
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                        sizes="(max-width: 640px) 100vw, 33vw"
                      />
                    </div>
                    <div className="p-5">
                      <span className="text-[0.7rem] font-medium text-brand">
                        {item.categories[0] || "Hospitality"}
                      </span>
                      <h3 className="mt-1 font-display text-base font-bold text-ink group-hover:text-brand">
                        <Link href={`/blog/${item.slug}`}>
                          {item.title}
                        </Link>
                      </h3>
                      <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-body">
                        {item.description}
                      </p>
                    </div>
                  </div>
                  <div className="border-t border-line/60 px-5 py-3 text-[0.72rem] text-muted">
                    {item.readTime}
                  </div>
                </article>
              ))}
            </div>
          </Container>
        </section>
      )}

      <CTASection
        heading="Ready to run your restaurant on autopilot?"
        description="Schedule a free demo with Recaho's restaurant specialists and discover how simple billing, KDS and automated inventory can be."
        primaryLabel="Book a free demo"
        primaryHref="/book-demo"
      />
    </main>
  );
}
