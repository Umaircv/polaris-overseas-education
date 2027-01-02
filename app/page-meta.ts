import type { Metadata } from "next";

const SITE_URL = "https://polarisoverseasedu.com";
const SITE_NAME = "Polaris Global Education Center";

/** Page metadata with its own canonical URL and share preview. */
export function pageMeta(title: string, description: string, path: string, type: "website" | "article" = "website"): Metadata {
  const shareTitle = `${title} | ${SITE_NAME}`;
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type,
      url: `${SITE_URL}${path}`,
      siteName: SITE_NAME,
      title: shareTitle,
      description,
      images: [{ url: "/og.jpg", width: 1200, height: 630, alt: SITE_NAME }],
    },
    twitter: { card: "summary_large_image", title: shareTitle, description, images: ["/og.jpg"] },
  };
}
