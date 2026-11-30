import type { MetadataRoute } from "next";
import { products } from "@/data/catalogue";
import { solutions } from "@/data/solutions";
import { blogs } from "@/data/blogs";
import { verifiedLocations } from "@/data/locations";
import { complianceModules } from "@/data/compliance";
import { site } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  const staticRoutes: { path: string; priority: number; changeFrequency: "daily" | "weekly" | "monthly" }[] = [
    { path: "/", priority: 1.0, changeFrequency: "daily" },
    { path: "/products", priority: 0.9, changeFrequency: "weekly" },
    { path: "/solutions", priority: 0.9, changeFrequency: "weekly" },
    { path: "/integrations", priority: 0.85, changeFrequency: "monthly" },
    { path: "/locations", priority: 0.9, changeFrequency: "weekly" },
    { path: "/customers", priority: 0.85, changeFrequency: "weekly" },
    { path: "/blog", priority: 0.9, changeFrequency: "daily" },
    { path: "/faq", priority: 0.8, changeFrequency: "monthly" },
    { path: "/partner", priority: 0.8, changeFrequency: "monthly" },
    { path: "/careers", priority: 0.7, changeFrequency: "monthly" },
    { path: "/about", priority: 0.7, changeFrequency: "monthly" },
    { path: "/contact", priority: 0.7, changeFrequency: "monthly" },
    { path: "/book-demo", priority: 0.85, changeFrequency: "monthly" },
    { path: "/privacy-policy", priority: 0.3, changeFrequency: "monthly" },
    { path: "/terms-and-conditions", priority: 0.3, changeFrequency: "monthly" },
    { path: "/refund-policy", priority: 0.3, changeFrequency: "monthly" },
    { path: "/shipping-policy", priority: 0.3, changeFrequency: "monthly" },
  ];

  return [
    ...staticRoutes.map((route) => ({
      url: route.path === "/" ? site.url : `${site.url}${route.path}`,
      lastModified: now,
      changeFrequency: route.changeFrequency,
      priority: route.priority,
    })),
    ...products.map((product) => ({
      url: `${site.url}/products/${product.slug}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.85,
    })),
    ...solutions.map((solution) => ({
      url: `${site.url}/solutions/${solution.slug}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
    ...blogs.map((blog) => ({
      url: `${site.url}/blog/${blog.slug}`,
      lastModified: new Date(blog.createdAt),
      changeFrequency: "monthly" as const,
      priority: 0.75,
    })),
    ...verifiedLocations.map((loc) => ({
      url: `${site.url}/locations/${loc.slug}`,
      lastModified: now,
      changeFrequency: "weekly" as const,
      priority: loc.type === "country" ? 0.85 : 0.8,
    })),
    ...complianceModules.map((c) => ({
      url: `${site.url}/compliance/${c.slug}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
  ];
}
