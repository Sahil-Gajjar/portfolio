import type { Metadata } from "next";
import { site } from "@/data/site";

type PageMetadata = { title: string | { absolute: string }; description: string; path: string };

/** Search and link-preview details for one page. */
export function pageMetadata({ title, description, path }: PageMetadata): Metadata {
  const shareTitle = typeof title === "string" ? `${title} | ${site.name}` : title.absolute;
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      siteName: site.name,
      locale: "en_IN",
      title: shareTitle,
      description,
      url: path,
      images: [{ url: "/og.png", width: 1200, height: 630, alt: `${site.name}, ${site.role}` }],
    },
    twitter: { card: "summary_large_image", title: shareTitle, description, images: ["/og.png"] },
  };
}
