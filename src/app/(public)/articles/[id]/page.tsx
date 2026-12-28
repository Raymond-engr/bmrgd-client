import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArticleActions } from "@/components/article/ArticleActions";
import { CitationTools } from "@/components/article/CitationTools";
import { TextSize } from "@/components/article/TextSize";
import { AbstractText } from "@/components/public/AbstractText";
import { Citation } from "@/components/public/Citation";
import { OtherPapers } from "@/components/public/OtherPapers";
import { PaperText } from "@/components/public/PaperText";
import { SectionNav } from "@/components/public/SectionNav";
import { h2, kind, link, meta } from "@/components/public/styles";
import { PageShell } from "@/components/site/PageShell";
import { articleMetadata } from "@/lib/articleMetadata";
import { DOI_PLACEHOLDER, LICENCE } from "@/lib/journal";
import { citationText, formatDate, issueHref, pageRange, pdfLabel, risRecord } from "@/lib/paper";
import { getCurrentIssue, getIssue, getPaper } from "@/lib/publicData";
import { cn } from "@/lib/utils";

type Props = PageProps<"/articles/[id]">;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const paper = await getPaper((await params).id);
  return paper ? articleMetadata(paper) : { title: "Page not found" };
}

const sectionHeading = "mb-3.5 font-sans text-[28px] font-extrabold leading-[1.12] tracking-[-0.015em]";

export default async function ArticlePage({ params }: Props) {
  const paper = await getPaper((await params).id);
  if (!paper) notFound();

  const { issue } = paper;
  const current = await getCurrentIssue();
  const inCurrent = Boolean(issue && current?.issue.id === issue.id);
  const sameIssue = issue ? (inCurrent ? current : await getIssue(issue.volumeId, issue.id)) : null;
  // A grouped "other papers" placeholder stands for no paper in particular, so it is not listed here.
  const others = (sameIssue?.papers ?? [])
    .filter((p) => p.id !== paper.id && !(p.placeholder && p.typeLabel))
    .slice(0, 3);

  const pages = pageRange(paper);
  const reference = citationText(paper);
  const marks = paper.authorMarks;

  const sections = [
    { id: "abstract", label: "Abstract" },
    { id: "cite", label: "How to cite" },
    { id: "authors", label: "Authors" },
    ...(others.length ? [{ id: "other", label: "In the same issue" }] : []),
  ];

  return (
    <PageShell
      title={paper.runningTitle ?? paper.title}
      issueLabel={issue?.label}
      current={inCurrent ? "/current-issue" : undefined}
    >
      <div className="wrap pt-11 pb-10">
        {issue && (
          <p className={cn(meta, "text-lg")}>
            <Link href={issueHref(issue, current?.issue.id)} className={link}>
              {issue.label}, Volume {issue.volumeNumber}, Number {issue.number}
            </Link>
            {pages && `, pages ${pages}`}
          </p>
        )}
        <h1 className="mt-3.5 max-w-[21em] text-[clamp(31px,4vw,50px)] font-semibold leading-[1.12] tracking-[-0.02em] text-balance">
          <PaperText>{paper.title}</PaperText>
        </h1>
        <p className="mt-5 max-w-[44em] text-[21px] leading-normal">
          {paper.authors.map((author, i) => (
            <span key={`${author}-${i}`}>
              {i > 0 && ", "}
              {author}
              {marks?.[i] && <sup className="ml-px text-[0.66em] leading-none">{marks[i]}</sup>}
            </span>
          ))}
        </p>
        <p className={cn(meta, "mt-2.5")}>
          <span className={kind}>{paper.typeName}</span>. Published {formatDate(paper.publishDate)}. Open access. DOI{" "}
          {paper.doi ?? DOI_PLACEHOLDER}
        </p>
        <ArticleActions
          pdf={paper.pdfUrl ? { href: paper.pdfUrl, label: `Download the ${pdfLabel(paper)}` } : undefined}
          citation={<Citation paper={paper} />}
          citationText={reference}
        />
      </div>

      <div className="wrap">
        <div className="border-t border-ink" />
      </div>

      <div className="wrap pt-11 pb-10 desk:grid desk:grid-cols-[200px_minmax(0,1fr)_240px] desk:gap-x-14">
        <SectionNav sections={sections}>
          <TextSize targetId="abstract-text" />
        </SectionNav>

        <div className="min-w-0">
          <section id="abstract" data-run="Abstract" className="pb-10 tab:pb-[52px]">
            <h2 className={sectionHeading}>Abstract</h2>
            <div id="abstract-text" className="text-xl">
              <AbstractText abstract={paper.abstract} keywords={paper.keywords} />
            </div>
          </section>

          <section id="cite" data-run="How to cite" className="pb-10 tab:pb-[52px]">
            <h2 className={sectionHeading}>How to cite this paper</h2>
            <Citation paper={paper} className="mt-0" />
            <CitationTools citationText={reference} ris={risRecord(paper)} />
          </section>

          <section id="authors" data-run="Authors and affiliations" className="pb-10 tab:pb-[52px]">
            <h2 className={sectionHeading}>Authors and affiliations</h2>
            <ol>
              {paper.affiliations.map((affiliation, i) => (
                <li key={affiliation} className="grid grid-cols-[22px_1fr] gap-1.5 py-1">
                  <span aria-hidden="true" className="text-[0.8em] leading-[2]">
                    {marks ? i + 1 : ""}
                  </span>
                  <span>{affiliation}</span>
                </li>
              ))}
            </ol>
            {paper.correspondingAuthor && (
              <p className="mt-5 max-w-[66ch]">
                Write to <b className="font-semibold">{paper.correspondingAuthor}</b> about this paper
                {paper.correspondingEmail && (
                  <>
                    :{" "}
                    <a href={`mailto:${paper.correspondingEmail}`} className={cn(link, "wrap-anywhere")}>
                      {paper.correspondingEmail}
                    </a>
                  </>
                )}
                .
                {paper.correspondingOrcid && (
                  <>
                    {" "}
                    ORCID{" "}
                    <a href={`https://orcid.org/${paper.correspondingOrcid}`} className={link}>
                      {paper.correspondingOrcid}
                    </a>
                  </>
                )}
              </p>
            )}
          </section>
        </div>

        <aside className="max-desk:mb-11">
          {paper.firstPageImage && paper.pdfUrl && (
            <a href={paper.pdfUrl} aria-label="Open the PDF" className="hidden h-[250px] overflow-hidden border border-rule hover:border-ink desk:block">
              <Image src={paper.firstPageImage} alt="First page of the paper as printed" width={900} height={1273} sizes="240px" className="h-auto w-full" />
            </a>
          )}
          <dl className="mt-[22px]">
            <div className="flex justify-between gap-3 border-t border-rule py-2 text-[17px]">
              <dt className="text-soft">Published</dt>
              <dd>{formatDate(paper.publishDate)}</dd>
            </div>
          </dl>
          <p className="border-t border-rule pt-3.5 text-[17px] leading-normal">
            Share and adapt this paper for non-commercial use, with credit to the authors.{" "}
            <a href={LICENCE.url} className={link}>
              {LICENCE.name}
            </a>
          </p>
        </aside>
      </div>

      {issue && others.length > 0 && (
        <section id="other" data-run="In the same issue" className="wrap pt-5 pb-[84px]">
          <div className="mb-5 flex flex-wrap items-baseline justify-between gap-x-8 gap-y-2">
            <h2 className={h2}>In the same issue</h2>
            <Link href={issueHref(issue, current?.issue.id)} className={link}>
              See the full issue
            </Link>
          </div>
          <OtherPapers papers={others} />
        </section>
      )}
    </PageShell>
  );
}
