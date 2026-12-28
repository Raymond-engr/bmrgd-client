import Image from "next/image";
import Link from "next/link";
import { ISSN_PLACEHOLDER, JOURNAL_NAME, TAGLINE } from "@/lib/journal";
import figure from "../../../public/images/journal-figure.webp";
import { SearchIcon } from "./SearchIcon";

const item = "inline-flex min-h-11 items-center gap-[7px] text-white no-underline hover:text-cream hover:underline";

/** The full nameplate, used on the issue pages. */
export function Masthead() {
  return (
    <header className="on-teal bg-teal text-white">
      <div className="wrap">
        <div className="flex min-h-[52px] items-center justify-between gap-6 font-sans text-sm">
          <div className="hidden gap-[22px] tab:flex">
            <Link href="/about" className={item}>
              About the journal
            </Link>
            <Link href="/contact" className={item}>
              Contact
            </Link>
          </div>
          <div className="flex w-full justify-between gap-[22px] tab:w-auto">
            <Link href="/search" className={item}>
              <SearchIcon />
              Search
            </Link>
            <Link href="/author/login" className={item}>
              Sign in
            </Link>
          </div>
        </div>
        <div className="flex items-center gap-3 pt-2 tab:items-end tab:gap-[22px] tab:pt-[26px]">
          <Image
            src={figure}
            alt="The journal's figure, kneeling with a magnifying glass that reads BMRGD"
            sizes="92px"
            priority
            className="h-[70px] w-[66px] flex-none tab:h-[98px] tab:w-[92px]"
          />
          <Link href="/" className="no-underline">
            <p className="font-sans text-[min(8.9vw,48px)] font-black uppercase leading-[0.96] tracking-[-0.015em] text-cream [font-stretch:112%] tab:whitespace-nowrap tab:pb-1.5 tab:text-[clamp(28px,4.4vw,56.5px)] tab:leading-[0.95]">
              {JOURNAL_NAME}
            </p>
          </Link>
        </div>
        <p className="mt-2.5 flex flex-wrap justify-between gap-x-8 gap-y-2 border-t-[3px] border-cream pt-[11px] pb-3.5 font-serif text-base leading-[1.35] tab:mt-0 tab:pt-[13px] tab:pb-[18px] tab:text-lg">
          <span>{TAGLINE}</span>
          <span className="lining-nums">ISSN {ISSN_PLACEHOLDER}</span>
        </p>
      </div>
    </header>
  );
}
