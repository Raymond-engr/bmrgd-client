import { getRunningIssue } from "@/lib/runningIssue";
import { InnerHeader } from "./InnerHeader";
import { Masthead } from "./Masthead";
import type { NavHref } from "./nav";
import { SiteBar } from "./SiteBar";
import { SiteFrame } from "./SiteFrame";

interface PageShellProps {
  /** Running head shown once the header has scrolled away. */
  title: string;
  current?: NavHref;
  /** "masthead" is the full nameplate used on the issue pages. */
  header?: "inner" | "masthead";
  /** Overrides the issue shown in the running head, for past material. */
  issueLabel?: string;
  children: React.ReactNode;
}

export async function PageShell({ title, current, header = "inner", issueLabel, children }: PageShellProps) {
  const label = issueLabel ?? (await getRunningIssue())?.label ?? "BMRGD-Biomedical Journal";
  return (
    <SiteFrame
      header={header === "masthead" ? <Masthead /> : <InnerHeader />}
      bar={<SiteBar issueLabel={label} title={title} current={current} />}
    >
      {children}
    </SiteFrame>
  );
}
