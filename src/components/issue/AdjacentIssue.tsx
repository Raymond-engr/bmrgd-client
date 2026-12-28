import Link from "next/link";
import { Cover } from "@/components/public/Cover";
import { PaperText } from "@/components/public/PaperText";
import { h2, link, meta, titleLink } from "@/components/public/styles";
import { formatDate, pageRange, paperHref, type Paper, type IssueMeta } from "@/lib/paper";

/** The neighbouring issue, shown under a contents list. */
export function AdjacentIssue({
  title,
  run,
  issue,
  paper,
  href,
  footer,
}: {
  title: string;
  run: string;
  issue: IssueMeta;
  /** The issue's first paper. */
  paper?: Paper;
  href: string;
  footer: { href: string; label: string };
}) {
  const pages = paper && pageRange(paper);
  return (
    <section data-run={run} className="bg-tint">
      <div className="wrap grid items-start gap-7 pt-[60px] pb-16 tab:grid-cols-[172px_minmax(0,1fr)] tab:gap-[52px]">
        <Cover issue={issue} href={href} className="h-[234px] w-[172px]" />
        <div>
          <h2 className={h2}>{title}</h2>
          <p className="mt-1 mb-[22px] text-lg italic text-soft tab:text-xl">
            {issue.label}, Volume {issue.volumeNumber}, Number {issue.number}
          </p>
          {paper && (
            <>
              <h3 className="max-w-[27em] text-2xl font-semibold leading-[1.28]">
                <Link href={paperHref(paper)} className={titleLink}>
                  <PaperText>{paper.title}</PaperText>
                </Link>
              </h3>
              <p className="mt-2 max-w-[62ch]">{paper.byline}</p>
              <p className={meta}>
                {paper.typeName}
                {pages && `, pages ${pages}`}. Published {formatDate(paper.publishDate)}
              </p>
            </>
          )}
          <p className="mt-[22px]">
            <Link href={footer.href} className={link}>
              {footer.label}
            </Link>
          </p>
        </div>
      </div>
    </section>
  );
}
