import { Metadata } from "next";
import { NormalizedPage } from "@/data/content";

type SEOProps = {
  title: string;
  description: string;
  path: string;

  image?: string;

  keywords?: string[];

  noIndex?: boolean;
};

export function generateSEO({
  title,
  description,
  path,
  image = "/og-image.jpg",
  keywords = [],
  noIndex = false,
}: SEOProps): Metadata {
  // Enforce clean absolute URL for canonicals
  const cleanPath = path.split("?")[0].replace(/\/+$/, "").replace(/\/+/g, "/");
  const absoluteUrl = `https://webndevs.com${cleanPath.startsWith("/") ? cleanPath : "/" + cleanPath}`;

  // Strip trailing/leading duplicate brand name if present and normalize legacy brand string
  const normalizedTitle = title.replace(/WND Digital Agency/gi, "WebNDevs").trim();
  const normalizedDescription = description.replace(/WND Digital Agency/gi, "WebNDevs").trim();
  const cleanTitle = normalizedTitle.replace(/\s*\|\s*WebNDevs$/i, "").trim();
  const titleMetadata = /^WebNDevs\b/i.test(cleanTitle)
    ? { absolute: cleanTitle }
    : cleanTitle;

  return {
    title: titleMetadata,

    description: normalizedDescription,

    keywords,

    robots: {
      index: !noIndex,
      follow: !noIndex,
    },

    ...(noIndex
      ? {}
      : {
          alternates: {
            canonical: absoluteUrl,
          },
        }),

    openGraph: {
      title: normalizedTitle,
      description: normalizedDescription,
      url: absoluteUrl,
      images: [
        {
          url: image,
          width: 1200,
          height: 630,
          alt: normalizedTitle,
        },
      ],
    },

    twitter: {
      card: "summary_large_image",
      title: normalizedTitle,
      description: normalizedDescription,
      images: [image],
    },
  };
}

// Overlays CMS-sourced SEO fields (seo_title, seo_description, meta_keywords,
// title) from a fetched CMS page onto hardcoded fallback SEOProps. The CMS
// value wins whenever it's present and non-empty; otherwise the hardcoded
// default is used, so every route keeps working even before an admin fills
// in SEO fields for that page.
export function generateSEOFromCMS(
  defaults: SEOProps,
  page: NormalizedPage | undefined
): Metadata {
  if (!page) return generateSEO(defaults);

  const rawTitle = ((page.seo_title as string) || (page.title as string) || "").trim();
  const seoTitle = /^home$/i.test(rawTitle) ? "" : rawTitle;
  const seoDescription = ((page.seo_description as string) || "").trim();
  const metaKeywords = page.meta_keywords
    ? (page.meta_keywords as string).split(",").map((keyword) => keyword.trim()).filter(Boolean)
    : [];

  return generateSEO({
    ...defaults,
    title: seoTitle || defaults.title,
    description: seoDescription || defaults.description,
    keywords: metaKeywords.length > 0 ? metaKeywords : defaults.keywords,
  });
}