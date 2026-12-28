import Link from "next/link";
import { pageRange, paperHref, type Paper } from "@/lib/paper";
import { cn } from "@/lib/utils";
import { PaperText } from "./PaperText";
import { kind, meta, titleLink } from "./styles";

/** Up to three other papers side by side, divided by rules. */
export function OtherPapers({ papers }: { papers: Paper[] }) {
  return (
    <div className="grid border-t border-ink tab:grid-cols-3">
      {papers.map((paper) => (
        <div
          key={paper.id}
          className="border-rule py-4 not-first:border-t tab:px-7 tab:pt-5 tab:pb-2 tab:first:pl-0 tab:not-first:border-t-0 tab:not-first:border-l"
        >
          <h3 className={cn("mb-1.5 text-[22px] leading-[1.35]", paper.placeholder && "text-ph")}>
            {paper.placeholder ? (
              paper.title
            ) : (
              <Link href={paperHref(paper)} className={titleLink}>
                <PaperText>{paper.title}</PaperText>
              </Link>
            )}
          </h3>
          <p className={meta}>
            <span className={kind}>{paper.typeName}</span>
            {paper.placeholder ? ", placeholder" : pageRange(paper) && `, pages ${pageRange(paper)}`}
          </p>
        </div>
      ))}
    </div>
  );
}
