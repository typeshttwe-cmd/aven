import type { MetadataRoute } from "next";
import { site } from "@/config/site";
import { getContent } from "@/content";

export default function sitemap(): MetadataRoute.Sitemap {
  const { nav, portfolio } = getContent();
  const paths = [
    "/",
    ...nav.map((item) => item.href),
    ...portfolio.projects.map((project) => `/portofoliu/${project.slug}`),
  ];

  return paths.map((path) => ({ url: new URL(path, site.url).toString() }));
}
