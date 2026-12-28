import Link from "next/link";
import { PaperText } from "@/components/public/PaperText";
import { kind, meta, titleLink } from "@/components/public/styles";
import { pageRange, paperHref } from "@/lib/paper";
import type { SearchHit } from "@/lib/search";

export function SearchResults({ hits }: { hits: SearchHit[] }) {
  if (!hits.length) {
    return (
      <p className="max-w-[32em] border-t border-ink pt-7 text-[23px]">
        Nothing matches that yet. Try one word, or an author&#8217;s surname.
      </p>
    );
  }

  return (
    <ul className="border-t border-ink">
      {hits.map(({ paper, before, match, after }) => (
        <li key={paper.id} className="border-b border-rule pt-[26px] pb-6">
          <h3 className="max-w-[28em] text-[27px] font-semibold leading-tight tracking-[-0.01em]">
            <Link href={paperHref(paper)} className={titleLink}>
              <PaperText>{paper.title}</PaperText>
            </Link>
          </h3>
          <p className="mt-2 max-w-[66ch]">{paper.byline}</p>
          <p className={meta}>
            <span className={kind}>{paper.typeName}</span>
            {paper.issue && `, ${paper.issue.label}`}
            {pageRange(paper) && `, pages ${pageRange(paper)}`}
          </p>
          {(before || match || after) && (
            <p className="mt-2.5 max-w-[66ch]">
              {before}
              {match && <mark className="bg-red-wash text-ink">{match}</mark>}
              {after}
            </p>
          )}
        </li>
      ))}
    </ul>
  );
}
