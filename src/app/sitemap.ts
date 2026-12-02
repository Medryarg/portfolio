import type { MetadataRoute } from "next";
import { personal } from "@/data/personal";
import { projects } from "@/data/projects";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: personal.siteUrl, changeFrequency: "monthly", priority: 1 },
    ...projects.map((p) => ({ url: `${personal.siteUrl}/projects/${p.slug}`, changeFrequency: "yearly" as const, priority: 0.7 }))
  ];
}
