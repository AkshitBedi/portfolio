import type { MetadataRoute } from "next";
import { portfolioData } from "@/data/portfolio";
import { writingArticles } from "@/data/writing";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = portfolioData.profile.siteUrl.replace(/\/+$/, "");
  const lastModified = new Date("2026-11-26");

  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: `${baseUrl}/`,
      lastModified,
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: `${baseUrl}/projects`,
      lastModified,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/writing`,
      lastModified,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/resume`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.8,
    },
  ];

  const projectRoutes: MetadataRoute.Sitemap = portfolioData.projects.map(
    (project) => ({
      url: `${baseUrl}/projects/${project.slug}`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.85,
    })
  );

  const writingRoutes: MetadataRoute.Sitemap = writingArticles.map(
    (article) => ({
      url: `${baseUrl}/writing/${article.slug}`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.8,
    })
  );

  return [...staticRoutes, ...projectRoutes, ...writingRoutes];
}
