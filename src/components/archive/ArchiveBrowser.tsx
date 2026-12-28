"use client";

import Link from "next/link";
import { useState } from "react";
import { inputClasses, labelClasses } from "@/components/form/Field";
import { Cover } from "@/components/public/Cover";
import { PaperText } from "@/components/public/PaperText";
import { ErrorState, LoadingState } from "@/components/public/States";
import { button, link, meta } from "@/components/public/styles";
import { issueHref, paperHref, shortByline, toPaper, type IssueMeta, type Paper, type PublicArticle } from "@/lib/paper";
import { cn } from "@/lib/utils";
import { publicationApi } from "@/services/api";

/** How many years show before "Show older years". */
const YEARS_SHOWN = 10;
/** The year menu and "every year" button appear from this many years. */
const YEARS_FOR_CONTROLS = 3;

interface ArchiveBrowserProps {
  /** Newest first. */
  issues: IssueMeta[];
  /** Papers already loaded on the server, by issue id. */
  initialPapers: Record<string, Paper[]>;
  currentIssueId?: string;
}

export function ArchiveBrowser({ issues, initialPapers, currentIssueId }: ArchiveBrowserProps) {
  const years = [...new Set(issues.map((issue) => issue.year))].sort((a, b) => b - a);
  const [open, setOpen] = useState<Record<number, boolean>>(() => ({ [years[0]]: true }));
  const [showAll, setShowAll] = useState(false);
  const [papers, setPapers] = useState(initialPapers);
  const [failed, setFailed] = useState<Record<string, boolean>>({});

  const load = async (wanted: IssueMeta[]) => {
    await Promise.all(
      wanted
        .filter((issue) => !papers[issue.id])
        .map(async (issue) => {
          setFailed((now) => ({ ...now, [issue.id]: false }));
          try {
            const response = await publicationApi.getArticlesByVolumeAndIssue(issue.volumeId, issue.id);
            const articles: PublicArticle[] = response.data ?? [];
            setPapers((now) => ({ ...now, [issue.id]: articles.map((a) => toPaper(a, issue)) }));
          } catch {
            setFailed((now) => ({ ...now, [issue.id]: true }));
          }
        }),
    );
  };

  const setYears = (chosen: number[], value: boolean) => {
    setOpen((now) => ({ ...now, ...Object.fromEntries(chosen.map((year) => [year, value])) }));
    if (value) void load(issues.filter((issue) => chosen.includes(issue.year)));
  };

  const goTo = (year: number) => {
    if (years.indexOf(year) >= YEARS_SHOWN) setShowAll(true);
    setYears([year], true);
    setTimeout(() => document.getElementById(`y${year}`)?.scrollIntoView(), 80);
  };

  const shown = showAll ? years : years.slice(0, YEARS_SHOWN);
  const older = years.slice(YEARS_SHOWN);
  const anyShut = shown.some((year) => !open[year]);

  return (
    <>
      {years.length >= YEARS_FOR_CONTROLS && (
        <div className="wrap flex flex-col gap-3.5 pb-[30px] tab:flex-row tab:flex-wrap tab:items-end">
          <label className={cn(labelClasses, "text-[15px] tab:w-[200px]")}>
            Go to a year
            <select
              defaultValue=""
              onChange={(event) => goTo(Number(event.target.value))}
              className={cn(inputClasses, "mt-1.5 min-h-12 py-0 text-lg")}
            >
              <option value="" disabled>
                Choose a year
              </option>
              {years.map((year) => (
                <option key={year} value={year}>
                  {year}
                </option>
              ))}
            </select>
          </label>
          <button type="button" className={button({ variant: "line" })} onClick={() => setYears(shown, anyShut)}>
            {anyShut ? "Show the papers in every year" : "Hide the papers in every year"}
          </button>
        </div>
      )}

      <div className="wrap">
        {shown.map((year) => {
          const inYear = issues.filter((issue) => issue.year === year);
          const isOpen = Boolean(open[year]);
          return (
            <section
              key={year}
              id={`y${year}`}
              data-run={String(year)}
              className={cn(
                "grid gap-5 border-t border-ink pt-[26px] tab:gap-[26px] desk:grid-cols-[200px_minmax(0,1fr)] desk:gap-14",
                isOpen ? "pb-12 desk:pb-[72px]" : "pb-12",
              )}
            >
              <div className="desk:sticky desk:top-[92px] desk:self-start">
                <h2 className="font-sans font-extrabold">
                  <button
                    type="button"
                    onClick={() => setYears([year], !isOpen)}
                    aria-expanded={isOpen}
                    aria-controls={`y${year}-body`}
                    className="group flex w-full items-center justify-between gap-4 text-left desk:block"
                  >
                    <span className="block text-[42px] leading-none tracking-[-0.03em] group-hover:text-red tab:text-[52px]">{year}</span>
                    <span className="inline-flex min-h-11 items-center gap-[9px] text-base font-[650] leading-tight text-teal group-hover:text-red">
                      <svg
                        width="14"
                        height="14"
                        viewBox="0 0 14 14"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.4"
                        aria-hidden="true"
                        className={cn("transition-transform duration-200", !isOpen && "-rotate-90")}
                      >
                        <path d="M2 4.5l5 5 5-5" />
                      </svg>
                      <span className="underline decoration-1 underline-offset-[0.25em]">{isOpen ? "Hide the papers" : "Show the papers"}</span>
                    </span>
                  </button>
                </h2>
                <p className="text-[17px] text-soft">
                  Volume {inYear[0].volumeNumber}, {inYear.length === 1 ? "1 issue" : `${inYear.length} issues`}
                </p>
              </div>

              <div id={`y${year}-body`} className="min-w-0">
                {isOpen ? (
                  <div className="animate-settle">
                    {inYear.map((issue) => (
                      <OpenIssue
                        key={issue.id}
                        issue={issue}
                        papers={papers[issue.id]}
                        failed={failed[issue.id]}
                        href={issueHref(issue, currentIssueId)}
                        onRetry={() => load([issue])}
                      />
                    ))}
                  </div>
                ) : (
                  <ul className="grid animate-settle grid-cols-2 gap-x-4 gap-y-7 pt-1 tab:grid-cols-[repeat(auto-fill,minmax(168px,1fr))] tab:gap-x-11 tab:gap-y-[34px]">
                    {inYear.map((issue) => (
                      <li key={issue.id}>
                        <Cover
                          issue={issue}
                          href={issueHref(issue, currentIssueId)}
                          className="max-tab:h-auto max-tab:w-full max-tab:aspect-[168/228] tab:h-[228px] tab:w-[168px]"
                        />
                        <h3 className="mt-4 font-sans text-[19px] font-extrabold leading-tight">
                          <Link href={issueHref(issue, currentIssueId)} className="text-ink no-underline hover:text-red hover:underline">
                            {issue.label}
                          </Link>
                        </h3>
                        <p className="mt-0.5 text-[17px] text-soft">
                          Volume {issue.volumeNumber}, Number {issue.number}
                        </p>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </section>
          );
        })}
      </div>

      {!showAll && older.length > 0 && (
        <div className="wrap">
          <div className="border-t border-ink pt-[30px] pb-14 desk:pb-20">
            <button type="button" className={cn(button({ variant: "line" }), "max-tab:w-full")} onClick={() => setShowAll(true)}>
              {older.length === 1 ? `Show ${older[0]}` : `Show ${older[older.length - 1]} to ${older[0]}`}
            </button>
          </div>
        </div>
      )}
    </>
  );
}

function OpenIssue({
  issue,
  papers,
  failed,
  href,
  onRetry,
}: {
  issue: IssueMeta;
  papers?: Paper[];
  failed?: boolean;
  href: string;
  onRetry: () => void;
}) {
  return (
    <div className="grid items-start gap-[22px] border-rule not-first:mt-11 not-first:border-t not-first:pt-11 tab:grid-cols-[170px_minmax(0,1fr)] tab:gap-11 desk:grid-cols-[200px_minmax(0,1fr)]">
      <Cover issue={issue} href={href} className="h-[232px] w-[170px] desk:h-[272px] desk:w-[200px]" />
      <div>
        <h3 className="font-sans text-[25px] font-extrabold leading-tight tracking-[-0.01em]">{issue.label}</h3>
        <p className="mt-0.5 text-xl italic text-soft">
          Volume {issue.volumeNumber}, Number {issue.number}
        </p>

        {!papers && failed ? (
          <ErrorState message="The papers in this issue did not load." onRetry={onRetry} className="mt-4" />
        ) : !papers ? (
          <LoadingState label="Loading the papers" />
        ) : papers.length === 0 ? (
          <p className="mt-4 text-soft">No papers are listed for this issue yet.</p>
        ) : (
          <ul className="mt-4">
            {papers.map((paper) => (
              <li key={paper.id} className="grid grid-cols-[36px_minmax(0,1fr)] gap-2 border-t border-rule py-3 leading-[1.4] tab:grid-cols-[48px_minmax(0,1fr)]">
                <span className={cn("text-[21px] leading-[1.3] lining-nums tabular-nums", paper.pages ? "text-teal" : "text-ph")}>
                  {paper.pages?.start ?? "00"}
                </span>
                <span>
                  {paper.placeholder ? (
                    <span className="text-ph">{paper.title}</span>
                  ) : (
                    <Link href={paperHref(paper)} className="text-xl font-semibold text-ink no-underline hover:text-red hover:underline tab:text-[21px]">
                      <PaperText>{paper.title}</PaperText>
                    </Link>
                  )}
                  <br />
                  <span className={cn(meta, "text-[17px]")}>
                    {paper.typeName}
                    {paper.placeholder ? ", placeholder" : `. ${shortByline(paper.authors)}`}
                  </span>
                </span>
              </li>
            ))}
          </ul>
        )}

        <p className="mt-4">
          <Link href={href} className={link}>
            Open the {issue.month} issue
          </Link>
        </p>
      </div>
    </div>
  );
}
