import { pageMeta } from "../page-meta";
import { SiteFooter, SiteHeader, WhatsAppFloat } from "../site-shell";
import CourseFinder from "./course-finder";

export const metadata = pageMeta(
  "Course Finder",
  "Search official national programme catalogues across ten Polaris study destinations, including Sweden, Austria, Cyprus, Malaysia and Finland.",
  "/course-finder",
);

export default function CourseFinderPage() {
  return (
    <main className="finder-page">
      <SiteHeader />
      <section className="finder-page-hero">
        <div>
          <p className="eyebrow"><span /> Verified sources and expert guidance</p>
          <h1>Find programmes with confidence.</h1>
          <p>Search all ten destinations through authoritative official catalogues, then ask Polaris to verify eligibility, deadlines and the best-fit route for your profile.</p>
          <span className="catalogue-note">Ten countries · Ten official catalogues</span>
        </div>
      </section>
      <CourseFinder />
      <SiteFooter />
      <WhatsAppFloat />
    </main>
  );
}
