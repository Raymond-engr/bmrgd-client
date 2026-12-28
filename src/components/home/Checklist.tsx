"use client";

import Link from "next/link";
import { useState } from "react";
import { button, link } from "@/components/public/styles";
import { ABSTRACT_WORD_LIMIT, capitalise, numberWord } from "@/lib/journal";

const ITEMS = [
  "The paper is not published, or under review, anywhere else.",
  `The abstract is ${ABSTRACT_WORD_LIMIT} words or fewer, with three to six keywords after it.`,
  "The file is in Microsoft Word, Times New Roman 12, with 1.5 or double spacing.",
  "References follow the Harvard format, in alphabetical order.",
  "Every author has approved the paper, and conflicts of interest are declared.",
  "The Copyright Transfer Form is signed.",
];

/** Six things to tick before sending a paper. Nothing is stored. */
export function Checklist() {
  const [ticked, setTicked] = useState<boolean[]>(() => ITEMS.map(() => false));
  const done = ticked.filter(Boolean).length;
  const left = ITEMS.length - done;

  const status =
    done === 0
      ? `${capitalise(numberWord(ITEMS.length))} things to check.`
      : left > 0
        ? `${left} left to check.`
        : `All ${numberWord(ITEMS.length)} are in place. We look forward to reading it.`;

  return (
    <div>
      <ul className="border-b border-rule">
        {ITEMS.map((item, i) => (
          <li key={item} className="border-t border-rule">
            <label className="grid grid-cols-[28px_1fr] gap-4 py-3.5 leading-[1.45]">
              <input
                type="checkbox"
                checked={ticked[i]}
                onChange={(event) => setTicked((now) => now.map((v, j) => (j === i ? event.target.checked : v)))}
                className="peer col-start-1 row-start-1 mt-0.5 size-6 cursor-pointer appearance-none border-[1.5px] border-ink bg-white checked:border-red checked:bg-red"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none col-start-1 row-start-1 mt-[9px] ml-[5.5px] h-[7px] w-[13px] scale-0 -rotate-45 border-b-[3px] border-l-[3px] border-white transition-transform duration-150 peer-checked:scale-100"
              />
              <span className="col-start-2 row-start-1">
                {item}
                {i === ITEMS.length - 1 && (
                  <>
                    {" "}
                    <Link href="/for-authors" className={link}>
                      Download the form
                    </Link>
                  </>
                )}
              </span>
            </label>
          </li>
        ))}
      </ul>
      <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3.5">
        <Link href="/submit" className={button()}>
          Submit a manuscript
        </Link>
        <p aria-live="polite" className="italic">
          {status}
        </p>
      </div>
    </div>
  );
}
