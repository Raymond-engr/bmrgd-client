import { AbstractText } from "@/components/public/AbstractText";
import { PaperText } from "@/components/public/PaperText";
import { JOURNAL_NAME } from "@/lib/journal";
import type { Paper } from "@/lib/paper";

/**
 * A typeset first page for papers the API sends without a picture. Sizes are
 * in cqw so the page keeps its proportions at any width.
 */
export function FirstPageSheet({ paper }: { paper: Paper }) {
  return (
    <div className="@container w-(--w) text-ink">
      <div className="h-[141.43cqw] overflow-hidden border border-rule bg-white px-[8cqw] py-[7cqw]">
        <p className="border-b border-ink pb-[1.5cqw] text-[2.4cqw] italic">
          {JOURNAL_NAME}
          {paper.issue && `, ${paper.issue.label}`}
        </p>
        <p className="mt-[4cqw] text-[5cqw] font-semibold leading-[1.18]">
          <PaperText>{paper.title}</PaperText>
        </p>
        <p className="mt-[2.5cqw] text-[2.7cqw] leading-snug">{paper.byline}</p>
        <div className="mt-[4cqw] text-[2.5cqw] leading-normal [&_p]:mt-[2cqw]">
          <AbstractText abstract={paper.abstract} keywords={paper.keywords} />
        </div>
      </div>
    </div>
  );
}
