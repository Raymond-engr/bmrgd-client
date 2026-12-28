import Link from "next/link";
import { Citation } from "@/components/public/Citation";
import { PaperActions } from "@/components/public/PaperActions";
import { PaperText } from "@/components/public/PaperText";
import { EmptyState } from "@/components/public/States";
import { actionLink, kind, meta, titleLink } from "@/components/public/styles";
import { citationText, formatDate, pageRange, paperHref, pdfLabel, type Paper } from "@/lib/paper";
import { cn } from "@/lib/utils";

/** The two most recent papers. The first carries its actions. */
export function NewestPapers({ papers, currentIssueId }: { papers: Paper[]; currentIssueId?: string }) {
  if (!papers.length) {
    return <EmptyState title="No papers have been published yet." />;
  }

  return papers.map((paper, i) => {
    const earlier = paper.issue && paper.issue.id !== currentIssueId;
    const pages = pageRange(paper);
    return (
      <article key={paper.id} className={cn(i > 0 && "mt-[26px] border-t border-rule pt-7")}>
        <h3
          className={cn(
            "max-w-[22em] font-semibold leading-[1.2] tracking-[-0.012em]",
            i === 0 ? "text-[clamp(25px,2.7vw,34px)]" : "text-[clamp(22px,2.1vw,26px)]",
          )}
        >
          <Link href={paperHref(paper)} className={titleLink}>
            <PaperText>{paper.title}</PaperText>
          </Link>
        </h3>
        <p className={cn(i === 0 ? "mt-3.5" : "mt-[9px]")}>{paper.byline}</p>
        <p className={meta}>
          <span className={kind}>{paper.typeName}</span>
          {earlier && `, from the ${paper.issue?.label} issue`}
          {pages && `, pages ${pages}`}. Published {formatDate(paper.publishDate)}
        </p>
        {i === 0 && (
          <PaperActions citation={<Citation paper={paper} />} citationText={citationText(paper)}>
            <Link href={paperHref(paper)} className={actionLink}>
              Abstract
            </Link>
            {paper.pdfUrl && (
              <a href={paper.pdfUrl} className={actionLink}>
                {pdfLabel(paper)}
              </a>
            )}
          </PaperActions>
        )}
      </article>
    );
  });
}
