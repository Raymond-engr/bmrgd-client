import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { PageHeading } from "@/components/public/PageHeading";
import { link } from "@/components/public/styles";
import { SearchInPlace } from "@/components/search/SearchInPlace";
import { PageShell } from "@/components/site/PageShell";
import { getSearchIndex } from "@/lib/publicData";
import figure from "../../public/images/journal-figure.webp";

export const metadata: Metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <PageShell title="Page not found">
      <div className="wrap grid items-end gap-x-16 pt-12 tab:pt-[72px] tab:grid-cols-[minmax(0,1fr)_230px] desk:grid-cols-[minmax(0,1fr)_380px]">
        <div className="pb-10 desk:pb-[88px]">
          <PageHeading title="We looked, and it is not here" />
          <p className="mt-[18px] max-w-[29em] text-[23px] leading-[1.45]">
            The link may be old, or the page may have moved. Papers never move, so try the search if you were after
            one.
          </p>
          <SearchInPlace index={getSearchIndex()} label="Title, author or keyword" className="mt-[30px]" />
          <p className="mt-[30px]">
            <Link href="/" className={link}>
              Go to the home page
            </Link>
            <br />
            <Link href="/current-issue" className={`${link} mt-2 inline-block`}>
              Read the current issue
            </Link>
          </p>
        </div>
        <Image
          src={figure}
          alt="The journal's figure, searching with a magnifying glass"
          sizes="380px"
          className="h-auto w-[230px] justify-self-end desk:w-[380px]"
        />
      </div>
    </PageShell>
  );
}
