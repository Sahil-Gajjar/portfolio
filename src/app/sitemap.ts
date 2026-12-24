import type { MetadataRoute } from "next";
import { projects, site } from "@/data/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["/", "/contact/", ...projects.map((p) => `/projects/${p.slug}/`)].map((path) => ({ url: new URL(path, site.url).href }));
}
