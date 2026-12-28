import Link from "next/link";
import { AbstractText } from "@/components/public/AbstractText";
import { Citation } from "@/components/public/Citation";
import { PaperActions } from "@/components/public/PaperActions";
import { PaperText } from "@/components/public/PaperText";
import { actionLink, meta, titleLink } from "@/components/public/styles";
import { citationText, formatDate, pageRange, paperHref, pdfLabel, type Paper } from "@/lib/paper";
import { cn } from "@/lib/utils";

const column = "col-span-2 tab:col-span-1 tab:col-start-2";

function groupByType(papers: Paper[]) {
  const groups = new Map<string, Paper[]>();
  for (const paper of papers) {
    groups.set(paper.typeName, [...(groups.get(paper.typeName) ?? []), paper]);
  }
  return [...groups];
}

/** The contents of an issue: page numbers in the margin, papers beside them. */
export function IssueListing({
  heading,
  subheading,
  papers,
}: {
  heading: string;
  subheading: string;
  papers: Paper[];
}) {
  return (
    <div className="grid grid-cols-[44px_minmax(0,1fr)] content-start gap-x-3.5 tab:grid-cols-[84px_minmax(0,1fr)] tab:gap-x-7 desk:grid-cols-[104px_minmax(0,1fr)] desk:gap-x-9">
      <h1 className={cn(column, "font-sans text-[28px] font-extrabold leading-[1.12] tracking-[-0.015em] tab:text-[32px]")}>
        {heading}
      </h1>
      <p className={cn(column, "mt-1 mb-7 text-lg italic text-soft tab:text-xl")}>{subheading}</p>

      {!papers.length && <p className={cn(column, "border-t border-ink pt-7 pb-10")}>No papers are listed for this issue yet.</p>}

      {groupByType(papers).map(([type, inGroup]) => (
        <section key={type} className="contents">
          <h2 className="col-span-2 border-t border-ink pt-[11px] font-sans text-base font-bold leading-[1.3] text-red tab:col-span-1 tab:col-start-2 tab:text-[17px]">
            {type}
          </h2>
          {inGroup.map((paper) =>
            paper.placeholder ? <PlaceholderRow key={paper.id} paper={paper} /> : <PaperRow key={paper.id} paper={paper} />,
          )}
        </section>
      ))}
    </div>
  );
}

const pageNumber = "text-[30px] leading-none lining-nums tabular-nums tab:text-right tab:text-[46px]";

function PaperRow({ paper }: { paper: Paper }) {
  const pages = pageRange(paper);
  return (
    <>
      <span className={cn(pageNumber, "pt-3.5 text-teal")}>
        {paper.pages && (
          <>
            <span className="sr-only">Page </span>
            {paper.pages.start}
          </>
        )}
      </span>
      <article className="pt-3 pb-6 tab:pb-[30px]">
        <h3 className="max-w-[26em] text-2xl font-semibold leading-[1.22] tracking-[-0.008em] text-pretty tab:text-[29px]">
          <Link href={paperHref(paper)} className={titleLink}>
            <PaperText>{paper.title}</PaperText>
          </Link>
        </h3>
        <p className="mt-[9px]">{paper.byline}</p>
        <p className={meta}>
          {pages && `Pages ${pages}. `}Published {formatDate(paper.publishDate)}
        </p>
        <PaperActions
          abstract={paper.abstract ? <AbstractText abstract={paper.abstract} /> : undefined}
          citation={<Citation paper={paper} />}
          citationText={citationText(paper)}
        >
          <Link href={paperHref(paper)} className={actionLink}>
            Full record
          </Link>
          {paper.pdfUrl && (
            <a href={paper.pdfUrl} className={actionLink}>
              {pdfLabel(paper)}
            </a>
          )}
        </PaperActions>
      </article>
    </>
  );
}

function PlaceholderRow({ paper }: { paper: Paper }) {
  return (
    <>
      <span aria-hidden="true" className={cn(pageNumber, "pt-2.5 text-[#7d9097]")}>
        00
      </span>
      <div className="pt-2.5 pb-6 tab:pb-[30px]">
        <h3 className="text-xl leading-snug text-ph tab:text-[23px]">{paper.title}</h3>
        <p className={meta}>Placeholder. Authors and pages to come from the editors.</p>
      </div>
    </>
  );
}
