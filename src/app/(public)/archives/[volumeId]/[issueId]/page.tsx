import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { AdjacentIssue } from "@/components/issue/AdjacentIssue";
import { IssueListing } from "@/components/issue/IssueListing";
import { Cover } from "@/components/public/Cover";
import { SubmitAside } from "@/components/public/Sidebar";
import { PageShell } from "@/components/site/PageShell";
import { issueHref, issueRunningHead, nextIssueLabel } from "@/lib/paper";
import { getCurrentIssue, getIssue, getIssues } from "@/lib/publicData";

type Props = PageProps<"/archives/[volumeId]/[issueId]">;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { volumeId, issueId } = await params;
  const entry = await getIssue(volumeId, issueId);
  if (!entry) return { title: "Page not found" };
  const { issue } = entry;
  return {
    title: `${issue.label} issue`,
    description: `The papers in Volume ${issue.volumeNumber}, Number ${issue.number} (${issue.label}).`,
    alternates: { canonical: `/archives/${issue.volumeId}/${issue.id}` },
  };
}

export default async function PastIssuePage({ params }: Props) {
  const { volumeId, issueId } = await params;
  const [entry, issues, current] = await Promise.all([getIssue(volumeId, issueId), getIssues(), getCurrentIssue()]);
  if (!entry) notFound();

  const { issue, papers } = entry;
  const head = issueRunningHead(issue);
  // The next newer issue, or the one before when this is already the newest.
  const newer = [...issues].reverse().find((other) => other.publishDate > issue.publishDate);
  const neighbour = newer ?? issues.find((other) => other.publishDate < issue.publishDate);
  const neighbourPapers = neighbour && (await getIssue(neighbour.volumeId, neighbour.id))?.papers;
  const neighbourHref = neighbour && issueHref(neighbour, current?.issue.id);

  return (
    <PageShell title={head} issueLabel={issue.label} header="masthead">
      <div className="wrap grid gap-x-11 desk:grid-cols-[minmax(0,1fr)_268px]">
        <section id="issue" data-run={head} className="pt-[52px] pb-2">
          <IssueListing heading={`${issue.label} issue`} subheading={`Volume ${issue.volumeNumber}, Number ${issue.number}`} papers={papers} />
        </section>
        <SubmitAside
          nextIssue={nextIssueLabel(current?.issue)}
          figure={<Cover issue={issue} className="h-[150px] w-full desk:mb-1.5 desk:h-[239px] desk:w-44" />}
          className="mt-3.5 mb-16 desk:sticky desk:top-28 desk:mt-[52px] desk:mb-0"
        />
      </div>
      {neighbour && neighbourHref && (
        <AdjacentIssue
          title={newer ? "The issue after this one" : "The issue before this one"}
          run={newer ? "Later issue" : "Earlier issue"}
          issue={neighbour}
          paper={neighbourPapers?.find((p) => !p.placeholder)}
          href={neighbourHref}
          footer={{
            href: neighbourHref,
            label: neighbour.id === current?.issue.id ? "Open the current issue" : `Open the ${neighbour.label} issue`,
          }}
        />
      )}
    </PageShell>
  );
}
