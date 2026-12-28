import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Checklist } from "@/components/home/Checklist";
import { Hero } from "@/components/home/Hero";
import { NewestPapers } from "@/components/home/NewestPapers";
import { Cover } from "@/components/public/Cover";
import { OtherPapers } from "@/components/public/OtherPapers";
import { SubmitAside } from "@/components/public/Sidebar";
import { button, h2, link } from "@/components/public/styles";
import { HomeNav } from "@/components/site/HomeNav";
import { SiteBar } from "@/components/site/SiteBar";
import { SiteFrame } from "@/components/site/SiteFrame";
import { BOARD_PREVIEW, BOARD_SIZE } from "@/data/board";
import {
  capitalise,
  FAVOURABLE_REVIEWS,
  FEE_ABROAD,
  FEE_NIGERIA,
  numberWord,
  REVIEWER_COUNT,
} from "@/lib/journal";
import { issueHref, issueRunningHead, nextIssueLabel } from "@/lib/paper";
import { getCurrentIssue, getIssue, getIssues } from "@/lib/publicData";
import { cn } from "@/lib/utils";
import bicycle from "../../../public/images/couple-on-bicycle.jpg";
import circle from "../../../public/images/research-group-circle.jpg";

export const metadata: Metadata = { alternates: { canonical: "/" } };

export default async function HomePage() {
  const [current, issues] = await Promise.all([getCurrentIssue(), getIssues()]);
  const real = current?.papers.filter((paper) => !paper.placeholder) ?? [];

  // Show two papers. A thin current issue is topped up from the one before.
  let newest = real.slice(0, 2);
  const previous = issues.find((issue) => issue.id !== current?.issue.id);
  if (newest.length < 2 && previous) {
    const earlier = await getIssue(previous.volumeId, previous.id);
    const fill = earlier?.papers.filter((paper) => !paper.placeholder) ?? [];
    newest = [...newest, ...fill].slice(0, 2);
  }

  const also = (current?.papers ?? []).filter((paper) => !newest.some((n) => n.id === paper.id)).slice(0, 3);
  const label = current ? issueRunningHead(current.issue) : "BMRGD-Biomedical Journal";
  const rowHead = "flex flex-wrap items-baseline justify-between gap-x-8 gap-y-2";

  return (
    <SiteFrame
      header={
        <header className="on-teal bg-teal text-white">
          <div className="wrap">
            <HomeNav />
            <Hero paper={newest[0]} issueMonth={current?.issue.month} />
          </div>
        </header>
      }
      bar={<SiteBar issueLabel={label} title={label} revealAfter="hero" />}
    >
      <section id="issue" className="wrap grid gap-y-12 pt-[68px] pb-[84px] desk:grid-cols-[minmax(0,1fr)_268px] desk:gap-x-16">
        <div>
          <h2 className={cn(h2, "mb-[30px]")}>Newest papers</h2>
          <NewestPapers papers={newest} currentIssueId={current?.issue.id} />
          {current && (
            <p className="mt-[34px]">
              <Link href="/current-issue" className={button()}>
                See the full {current.issue.month} issue
              </Link>
            </p>
          )}
        </div>
        <SubmitAside nextIssue={nextIssueLabel(current?.issue)} className="desk:mt-1" />
      </section>

      <section id="about" data-run="What we publish" className="wrap grid items-center gap-7 pt-3 pb-[76px] tab:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] tab:gap-12 desk:gap-[72px]">
        <figure className="max-w-[330px] justify-self-center">
          <Image src={bicycle} alt="A couple riding a bicycle, with the journal's figure in the front basket" sizes="330px" className="h-auto w-full" />
          <figcaption className="mt-2.5 text-center text-lg italic leading-[1.4]">
            Bridging the gap between professionals and the society
          </figcaption>
        </figure>
        <div>
          <h2 className={h2}>What we publish</h2>
          <p className="mt-[18px] max-w-[36em] text-[21px] leading-normal tab:text-[25px]">
            Molecular biology, biochemistry, cell biology, biotechnology, biological engineering, genetics,
            bioinformatics, biostatistics, neuroscience, microbiology, virology, immunology, parasitology,
            physiology, pathology, embryology, anatomy, pharmacology, toxicology, and any other work in the
            biomedical field.
          </p>
          <p className="mt-[18px] max-w-[36em]">
            Papers may concern human or veterinary health. Work that brings several specialties together is
            especially welcome.
          </p>
        </div>
      </section>

      <section id="authors" data-run="Before you send your paper" className="bg-tint">
        <div className="wrap grid gap-7 pt-[76px] pb-20 tab:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] tab:gap-12 desk:gap-[72px]">
          <div>
            <h2 className={h2}>Before you send your paper</h2>
            <p className="mt-[18px] max-w-[34em]">
              Tick these off first. They are what the editors look for before a paper goes out to review.
            </p>
            <p className="mt-[18px] max-w-[34em]">
              {capitalise(numberWord(REVIEWER_COUNT))} independent experts then read it without seeing your name.
              If {numberWord(FAVOURABLE_REVIEWS)} of the {numberWord(REVIEWER_COUNT)} support it, you will be asked
              to make corrections. Allow 4 to 9 weeks from start to finish.
            </p>
            <p className="mt-[18px] max-w-[34em]">
              The fee is {FEE_NIGERIA} for Nigerian authors and {FEE_ABROAD} for authors abroad. You pay only after
              your paper is accepted.
            </p>
          </div>
          <Checklist />
        </div>
      </section>

      {current && also.length > 0 && (
        <section className="wrap pt-[84px] pb-16" data-run={`${current.issue.label} issue`}>
          <div className={cn(rowHead, "mb-5")}>
            <h2 className={h2}>Also in the {current.issue.label} issue</h2>
            <Link href="/current-issue" className={link}>
              See the full issue
            </Link>
          </div>
          <OtherPapers papers={also} />
        </section>
      )}

      {issues.length > 0 && (
        <section className={cn("wrap pb-16", also.length ? "" : "pt-[84px]")} data-run="Archive">
          <div className="grid grid-cols-2 items-end gap-x-4 gap-y-[30px] tab:grid-cols-[200px_200px_minmax(0,1fr)] tab:gap-12">
            {issues.slice(0, 2).map((issue) => (
              <Cover
                key={issue.id}
                issue={issue}
                href={issueHref(issue, current?.issue.id)}
                className="max-tab:h-[232px] max-tab:w-full"
              />
            ))}
            <div className="max-tab:col-span-2">
              <h2 className={h2}>The shelf so far</h2>
              <p className="mt-3 max-w-[21em]">
                {issues.length === 1 ? "One issue is out." : `${capitalise(numberWord(issues.length))} issues are out.`}{" "}
                From 2027 the journal appears every February and August.
              </p>
              <p className="mt-3">
                <Link href="/archives" className={link}>
                  Open the archive
                </Link>
              </p>
            </div>
          </div>
        </section>
      )}

      <section id="board" data-run="Editorial board" className="wrap pt-5 pb-[88px]">
        <div className={cn(rowHead, "mb-7 border-t border-ink pt-5")}>
          <h2 className={h2}>Who reads your work</h2>
          <Link href="/editorial-board" className={link}>
            See all {BOARD_SIZE} board members
          </Link>
        </div>
        <ul className="grid grid-cols-2 gap-x-4 gap-y-6 tab:grid-cols-3 tab:gap-5 desk:grid-cols-6">
          {BOARD_PREVIEW.map((person) => (
            <li key={person.name}>
              <Image src={person.photo} alt={person.name} width={430} height={500} sizes="(min-width: 1101px) 180px, 45vw" className="aspect-[43/50] h-auto w-full object-cover" />
              <h3 className="mt-3 text-lg font-semibold leading-tight">{person.name}</h3>
              <p className="mt-[3px] text-base leading-[1.35] text-soft">
                {person.role}, {person.discipline}
              </p>
            </li>
          ))}
        </ul>
      </section>

      <section className="bg-tint">
        <div className="wrap grid items-center gap-7 py-16 tab:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] tab:gap-12 desk:gap-[72px]">
          <Image
            src={circle}
            alt="Researchers holding hands in a circle around the name of the Biomedical Research Group for Development"
            sizes="400px"
            className="h-auto w-full max-w-[400px] justify-self-center mix-blend-multiply"
          />
          <div>
            <h2 className="font-sans text-[clamp(30px,3.6vw,46px)] font-extrabold leading-[1.08] tracking-[-0.015em] text-balance">
              Training, Research and Capacity Building
            </h2>
            <p className="mt-6 max-w-[27em] text-[23px] leading-[1.45]">
              Our mission is building a better future through team work. Our vision is translating biomedical
              science and discoveries into practical realities.
            </p>
          </div>
        </div>
      </section>
    </SiteFrame>
  );
}
