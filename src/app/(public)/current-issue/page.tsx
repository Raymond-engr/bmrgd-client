import type { Metadata } from "next";
import { AdjacentIssue } from "@/components/issue/AdjacentIssue";
import { IssueListing } from "@/components/issue/IssueListing";
import { EmptyState } from "@/components/public/States";
import { SubmitAside } from "@/components/public/Sidebar";
import { PageShell } from "@/components/site/PageShell";
import { issueHref, issueRunningHead, nextIssueLabel } from "@/lib/paper";
import { getCurrentIssue, getIssue, getIssues } from "@/lib/publicData";

export const metadata: Metadata = {
  title: "Current issue",
  description: "The papers in the newest issue of the journal.",
  alternates: { canonical: "/current-issue" },
};

export default async function CurrentIssuePage() {
  const [current, issues] = await Promise.all([getCurrentIssue(), getIssues()]);

  if (!current) {
    return (
      <PageShell title="Current issue" current="/current-issue" header="masthead">
        <div className="wrap py-[52px]">
          <EmptyState title="No issue has been published yet." />
        </div>
      </PageShell>
    );
  }

  const { issue, papers } = current;
  const head = issueRunningHead(issue);
  const earlier = issues.find((other) => other.publishDate < issue.publishDate);
  const earlierPapers = earlier && (await getIssue(earlier.volumeId, earlier.id))?.papers;

  return (
    <PageShell title={head} issueLabel={issue.label} current="/current-issue" header="masthead">
      <div className="wrap grid gap-x-11 desk:grid-cols-[minmax(0,1fr)_268px]">
        <section id="issue" data-run={head} className="pt-[52px] pb-2">
          <IssueListing heading="In this issue" subheading={`${issue.label}, Volume ${issue.volumeNumber}, Number ${issue.number}`} papers={papers} />
        </section>
        <SubmitAside
          nextIssue={nextIssueLabel(issue)}
          className="mt-3.5 mb-16 desk:sticky desk:top-28 desk:mt-[52px] desk:mb-0"
        />
      </div>
      {earlier && (
        <AdjacentIssue
          title="The issue before this one"
          run="Earlier issue"
          issue={earlier}
          paper={earlierPapers?.find((p) => !p.placeholder)}
          href={issueHref(earlier, issue.id)}
          footer={{ href: "/archives", label: "See every issue in the archive" }}
        />
      )}
    </PageShell>
  );
}
