import Link from "next/link";
import { button } from "@/components/public/styles";
import { TAGLINE } from "@/lib/journal";
import type { Paper } from "@/lib/paper";
import { cn } from "@/lib/utils";
import { FirstPageSheet } from "./FirstPageSheet";
import { HeroLens } from "./HeroLens";

/** Nameplate and, when there is a paper to show, its first page. */
export function Hero({ paper, issueMonth }: { paper?: Paper; issueMonth?: string }) {
  const action = cn(
    button({ variant: "cream" }),
    "max-tab:whitespace-nowrap max-tab:px-1 max-tab:text-[min(3.85vw,15px)]",
  );

  return (
    <div
      id="hero"
      className="grid grid-cols-[minmax(0,1fr)] items-end gap-y-[26px] pt-1.5 tab:min-h-[560px] tab:grid-cols-[minmax(0,1fr)_330px] tab:gap-x-8 tab:pt-0 desk:min-h-[660px] desk:grid-cols-[minmax(0,1fr)_440px] desk:gap-x-14"
    >
      <div className="@container self-center tab:pb-14">
        <h1 className="font-sans text-[min(12.1vw,60px)] font-black uppercase leading-[0.9] tracking-[-0.025em] text-cream [font-stretch:112%] tab:text-[min(clamp(46px,7.05vw,90px),14cqw)]">
          BMRGD-
          <br />
          Biomedical
          <br />
          Journal
        </h1>
        <p className="mt-3 max-w-[27em] text-lg leading-[1.4] tab:mt-[26px] tab:text-[21px] tab:leading-[1.45]">
          {TAGLINE}. Peer reviewed, and open for anyone to read.
        </p>
        <div className="mt-[18px] grid grid-cols-2 gap-2.5 tab:mt-[30px] tab:flex tab:flex-wrap tab:gap-3.5">
          <Link href="/current-issue" className={action}>
            {issueMonth ? `Read the ${issueMonth} issue` : "Read the current issue"}
          </Link>
          <Link href="/submit" className={action}>
            Submit a manuscript
          </Link>
        </div>
      </div>

      {paper && (
        <HeroLens
          image={paper.firstPageImage}
          sheet={paper.firstPageImage ? undefined : <FirstPageSheet paper={paper} />}
          alt={`First page of "${paper.title}"${paper.issue ? `, ${paper.issue.label} issue` : ""}`}
        />
      )}
    </div>
  );
}
