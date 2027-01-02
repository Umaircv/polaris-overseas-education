import { InnerPage, PageHero } from "./page-chrome";

export default function NotFound() {
  return (
    <InnerPage>
      <PageHero
        eyebrow="Page not found"
        title="This page has moved"
        accent="or does not exist."
        description="Use the menu above, go back to the home page, or ask a Polaris counsellor on WhatsApp for what you need."
        primaryHref="/"
        primaryLabel="Go to home page"
        secondaryHref="/scholarships"
        secondaryLabel="Find scholarships"
      />
    </InnerPage>
  );
}
