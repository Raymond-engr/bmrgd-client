import type { Metadata } from "next";
import { ArchiveBrowser } from "@/components/archive/ArchiveBrowser";
import { PageHeading } from "@/components/public/PageHeading";
import { EmptyState } from "@/components/public/States";
import { SearchInPlace } from "@/components/search/SearchInPlace";
import { PageShell } from "@/components/site/PageShell";
import { getCurrentIssue, getIssue, getIssues, getSearchIndex } from "@/lib/publicData";

export const metadata: Metadata = {
  title: "Archive",
  description: "Every published issue of the journal, newest first.",
  alternates: { canonical: "/archives" },
};

export default async function ArchivePage() {
  const [issues, current] = await Promise.all([getIssues(), getCurrentIssue()]);
  const latest = issues.filter((issue) => issue.year === issues[0]?.year);
  const loaded = await Promise.all(latest.map((issue) => getIssue(issue.volumeId, issue.id)));
  const initialPapers = Object.fromEntries(loaded.flatMap((entry) => (entry ? [[entry.issue.id, entry.papers]] : [])));

  return (
    <PageShell title="Archive" current="/archives">
      <div className="wrap pt-14 pb-[52px]">
        <PageHeading title="Archive">Every issue we have published, newest first. All of it is free to read.</PageHeading>
        <SearchInPlace
          index={getSearchIndex()}
          label="Search every issue"
          placeholder="Title, author or keyword"
          className="mt-[26px]"
        />
      </div>
      {issues.length ? (
        <ArchiveBrowser issues={issues} initialPapers={initialPapers} currentIssueId={current?.issue.id} />
      ) : (
        <div className="wrap">
          <EmptyState title="No issues have been published yet." />
        </div>
      )}
    </PageShell>
  );
}
