import { useEffect } from "react";
import { SITE_CONSTANTS } from "@/data/siteConstants";

const SITE_ORIGIN = SITE_CONSTANTS.canonicalOrigin;
const OG_IMAGE_URL = `${SITE_ORIGIN}/og-preview.jpg`;
const OG_IMAGE_ALT =
  "Yash Mishra — Builder & Engineer turning messy B2B workflows into shipped 0→1 products, featuring Compliance Shield (GST vs. GSTR-2B reconciliation, Sec 16(2)(aa) ITC, v2 PRD & RICE)";

interface PageMetaProps {
  title: string;
  description: string;
  noIndex?: boolean;
  canonicalPath?: string;
}

function setMetaTag(
  selector: string,
  attribute: "name" | "property",
  key: string,
  content: string
) {
  let element = document.head.querySelector(selector);
  if (!element) {
    element = document.createElement("meta");
    element.setAttribute(attribute, key);
    document.head.appendChild(element);
  }
  element.setAttribute("content", content);
}

export default function PageMeta({
  title,
  description,
  noIndex = false,
  canonicalPath,
}: PageMetaProps) {
  useEffect(() => {
    document.title = title;

    const rawPath = canonicalPath ?? window.location.pathname;
    const normalizedPath =
      rawPath === "/" ? "/" : rawPath.replace(/\/+$/, "");
    const canonicalUrl = `${SITE_ORIGIN}${normalizedPath}`;

    setMetaTag('meta[name="description"]', "name", "description", description);
    setMetaTag(
      'meta[name="robots"]',
      "name",
      "robots",
      noIndex ? "noindex, nofollow" : "index, follow"
    );

    // Open Graph
    setMetaTag('meta[property="og:type"]', "property", "og:type", "website");
    setMetaTag(
      'meta[property="og:site_name"]',
      "property",
      "og:site_name",
      "Yash Mishra"
    );
    setMetaTag('meta[property="og:title"]', "property", "og:title", title);
    setMetaTag(
      'meta[property="og:description"]',
      "property",
      "og:description",
      description
    );
    setMetaTag('meta[property="og:url"]', "property", "og:url", canonicalUrl);
    setMetaTag(
      'meta[property="og:image"]',
      "property",
      "og:image",
      OG_IMAGE_URL
    );
    setMetaTag(
      'meta[property="og:image:secure_url"]',
      "property",
      "og:image:secure_url",
      OG_IMAGE_URL
    );
    setMetaTag(
      'meta[property="og:image:type"]',
      "property",
      "og:image:type",
      "image/jpeg"
    );
    setMetaTag(
      'meta[property="og:image:width"]',
      "property",
      "og:image:width",
      "1200"
    );
    setMetaTag(
      'meta[property="og:image:height"]',
      "property",
      "og:image:height",
      "630"
    );
    setMetaTag(
      'meta[property="og:image:alt"]',
      "property",
      "og:image:alt",
      OG_IMAGE_ALT
    );

    // Twitter / X Cards
    setMetaTag(
      'meta[name="twitter:card"]',
      "name",
      "twitter:card",
      "summary_large_image"
    );
    setMetaTag('meta[name="twitter:title"]', "name", "twitter:title", title);
    setMetaTag(
      'meta[name="twitter:description"]',
      "name",
      "twitter:description",
      description
    );
    setMetaTag(
      'meta[name="twitter:image"]',
      "name",
      "twitter:image",
      OG_IMAGE_URL
    );
    setMetaTag(
      'meta[name="twitter:image:alt"]',
      "name",
      "twitter:image:alt",
      OG_IMAGE_ALT
    );

    let canonical = document.head.querySelector('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement("link");
      canonical.setAttribute("rel", "canonical");
      document.head.appendChild(canonical);
    }
    canonical.setAttribute("href", canonicalUrl);
  }, [title, description, noIndex, canonicalPath]);

  return null;
}
