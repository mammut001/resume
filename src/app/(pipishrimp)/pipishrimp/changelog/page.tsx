import { Container, Section } from "@/components/pipishrimp";
import { fetchChangelog } from "@/components/pipishrimp/changelog";
import { ChangelogIntro } from "@/components/pipishrimp/ChangelogIntro";
import { ChangelogList } from "@/components/pipishrimp/ChangelogList";

export const metadata = {
  title: "Changelog",
  description: "Latest commits on the PipiShrimp repository.",
};

// Next.js 16 requires this export to be a static string literal.
// The page is always rendered on demand, but `fetchChangelog` still
// applies a 5-minute revalidation window at the data-cache layer, so
// production traffic to GitHub is throttled to ~once per 5 minutes
// per instance regardless of how dynamic this page is.
export const dynamic = "force-dynamic";

export default async function ChangelogPage() {
  // Server-side fetch. We always await here, so by the time React
  // renders, we already know which of the three states we are in
  // (ok / empty / error) and the UI can switch on `result.status`
  // without ever showing a loading spinner.
  const result = await fetchChangelog();

  return (
    <div className="ps-enter">
      <ChangelogIntro />

      <Section>
        <Container>
          <ChangelogList initialResult={result} />
        </Container>
      </Section>
    </div>
  );
}
