import Image from "next/image";
import Link from "next/link";
import { JOURNAL_NAME } from "@/lib/journal";
import figure from "../../../public/images/journal-figure.webp";
import { SearchIcon } from "./SearchIcon";

const item = "inline-flex min-h-11 items-center gap-[7px] text-white no-underline hover:text-cream hover:underline";

/** The small masthead on inside pages. */
export function InnerHeader() {
  return (
    <header className="on-teal bg-teal">
      <div className="wrap flex min-h-[70px] items-center justify-between gap-3 tab:min-h-[84px] tab:gap-6">
        <Link href="/" className="flex items-center gap-2.5 no-underline tab:gap-[13px]">
          <Image src={figure} alt="" sizes="50px" priority className="h-[43px] w-10 tab:h-[53px] tab:w-[50px]" />
          <span className="max-w-[11.5em] font-sans text-[17px] font-black uppercase leading-none tracking-[-0.01em] text-cream [font-stretch:112%] tab:max-w-none tab:text-[23px]">
            {JOURNAL_NAME}
          </span>
        </Link>
        <div className="flex gap-4 font-sans text-sm tab:gap-[22px]">
          <Link href="/about" className={`${item} max-tab:hidden`}>
            About
          </Link>
          <Link href="/contact" className={`${item} max-tab:hidden`}>
            Contact
          </Link>
          <Link href="/search" className={item} aria-label="Search">
            <SearchIcon />
            <span className="max-tab:hidden">Search</span>
          </Link>
          <Link href="/author/login" className={`${item} whitespace-nowrap`}>
            Sign in
          </Link>
        </div>
      </div>
    </header>
  );
}
