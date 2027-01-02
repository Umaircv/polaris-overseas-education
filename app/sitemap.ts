import type { MetadataRoute } from "next";
import { blogPosts } from "./blogs/blog-data";

const SITE_URL = "https://polarisoverseasedu.com";
const pages = [
  "/", "/course-finder", "/italy-course-finder", "/scholarships", "/destinations",
  "/services", "/services/study-abroad", "/services/scholarships", "/services/ielts-preparation",
  "/book-ielts-demo", "/study-abroad-steps", "/blogs", "/our-office",
];

export default function sitemap(): MetadataRoute.Sitemap {
  return [...pages, ...blogPosts.map((post) => `/blogs/${post.slug}`)].map((path) => ({ url: `${SITE_URL}${path}` }));
}
