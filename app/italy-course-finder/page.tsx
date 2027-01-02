import { pageMeta } from "../page-meta";
import { SiteFooter, SiteHeader, WhatsAppFloat } from "../site-shell";
import ItalyCourseFinder from "./italy-course-finder";

export const metadata = pageMeta(
  "Italy Course Finder",
  "Search Italy's current university programmes by discipline, qualification, language, city, university type, access and delivery mode using official MUR data.",
  "/italy-course-finder",
);

export default function ItalyCourseFinderPage() {
  return (
    <main className="italy-finder-page">
      <SiteHeader />
      <ItalyCourseFinder />
      <SiteFooter />
      <WhatsAppFloat />
    </main>
  );
}
