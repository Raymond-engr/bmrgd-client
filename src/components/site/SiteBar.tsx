"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { button } from "@/components/public/styles";
import { cn } from "@/lib/utils";
import { NAV_LINKS, SECONDARY_LINKS, type NavHref } from "./nav";
import { useMenu } from "./useMenu";

interface SiteBarProps {
  /** Shown before the page header has scrolled away. */
  issueLabel: string;
  /** Shown afterwards, until a section with data-run takes over. */
  title: string;
  current?: NavHref;
  /**
   * Home page only: the bar stays out of sight until the element with this id
   * has scrolled past.
   */
  revealAfter?: string;
}

/** The sticky bar. Its left side is a running head for the section on screen. */
export function SiteBar({ issueLabel, title, current, revealAfter }: SiteBarProps) {
  const bar = useRef<HTMLDivElement>(null);
  const [head, setHead] = useState<{ past: boolean; running: string }>({ past: false, running: issueLabel });
  const { open, toggle, close } = useMenu();

  useEffect(() => {
    const update = () => {
      const mark = revealAfter ? document.getElementById(revealAfter) : null;
      const past = mark
        ? mark.getBoundingClientRect().bottom < 0
        : (bar.current?.getBoundingClientRect().top ?? 1) <= 0;

      let running = past ? title : issueLabel;
      if (past) {
        document.querySelectorAll("[data-run]").forEach((section) => {
          const box = section.getBoundingClientRect();
          if (box.top < 170 && box.bottom > 90) running = section.getAttribute("data-run") ?? running;
        });
      }
      setHead((now) => (now.past === past && now.running === running ? now : { past, running }));
    };

    update();
    document.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      document.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [issueLabel, title, revealAfter]);

  const navLink =
    "inline-flex min-h-11 items-center text-ink no-underline hover:text-red hover:underline aria-[current=page]:underline aria-[current=page]:decoration-red aria-[current=page]:decoration-[3px] aria-[current=page]:underline-offset-[0.45em]";

  return (
    <div
      ref={bar}
      className={cn(
        "z-20 border-b border-ink bg-white",
        revealAfter
          ? "fixed inset-x-0 top-0 transition-[translate,visibility] duration-200 ease-settle"
          : "sticky top-0",
        revealAfter && !head.past && "invisible -translate-y-full",
      )}
    >
      <div className="wrap flex min-h-[60px] items-center justify-between gap-3.5 tab:min-h-16 tab:justify-start tab:gap-7">
        <span className="mr-auto hidden min-w-0 truncate text-[17px] italic tab:block font-serif">
          {head.running}
        </span>
        <button
          type="button"
          onClick={toggle}
          aria-expanded={open}
          aria-controls="bar-menu"
          className={cn(button({ variant: "line" }), "max-tab:-order-1 desk:hidden")}
        >
          Menu
        </button>
        <nav
          id="bar-menu"
          aria-label="Main"
          className={cn(
            "font-sans text-base font-[550] desk:static desk:flex desk:gap-[26px] desk:border-0 desk:p-0",
            open
              ? "absolute inset-x-0 top-full grid gap-0.5 border-b border-ink bg-white px-5 pt-2 pb-4 tab:px-10"
              : "hidden",
          )}
        >
          {NAV_LINKS.map((entry) => (
            <Link
              key={entry.href}
              href={entry.href}
              onClick={close}
              aria-current={current === entry.href ? "page" : undefined}
              className={navLink}
            >
              {entry.label}
            </Link>
          ))}
          {SECONDARY_LINKS.map((entry) => (
            <Link key={entry.href} href={entry.href} onClick={close} className={cn(navLink, "desk:hidden")}>
              {entry.label}
            </Link>
          ))}
        </nav>
        <Link href="/submit" className={cn(button({ variant: "red" }), "shrink-0")}>
          Submit a manuscript
        </Link>
      </div>
    </div>
  );
}
