"use client";

import Link from "next/link";
import { cn } from "@/lib/utils";
import { NAV_LINKS, SECONDARY_LINKS } from "./nav";
import { SearchIcon } from "./SearchIcon";
import { useMenu } from "./useMenu";

const item = "inline-flex min-h-11 items-center gap-[7px] text-white no-underline hover:text-cream hover:underline";

/** Navigation on the home page's teal header. */
export function HomeNav() {
  const { open, toggle, close } = useMenu();

  return (
    <div className="flex min-h-[60px] items-center gap-7 font-sans text-base text-white tab:min-h-[76px]">
      <button
        type="button"
        onClick={toggle}
        aria-expanded={open}
        aria-controls="home-menu"
        className="inline-flex min-h-11 items-center font-[650] desk:hidden"
      >
        Menu
      </button>
      <nav
        id="home-menu"
        aria-label="Main"
        className={cn(
          "font-[550] desk:static desk:flex desk:gap-7 desk:bg-transparent desk:p-0",
          open
            ? "absolute inset-x-0 top-[60px] z-10 grid gap-0.5 bg-teal-deep px-5 pt-2 pb-4 tab:top-[76px] tab:px-10"
            : "hidden",
        )}
      >
        {[...NAV_LINKS, ...SECONDARY_LINKS].map((entry) => (
          <Link key={entry.href} href={entry.href} onClick={close} className={item}>
            {entry.label}
          </Link>
        ))}
      </nav>
      <div className="ml-auto flex gap-[22px] text-sm">
        <Link href="/search" className={item}>
          <SearchIcon />
          Search
        </Link>
        <Link href="/author/login" className={item}>
          Sign in
        </Link>
      </div>
    </div>
  );
}
