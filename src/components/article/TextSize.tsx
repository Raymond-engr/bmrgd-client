"use client";

import { useState } from "react";

const SIZES = [
  { label: "Smaller text", target: "17px", button: "text-[15px]" },
  { label: "Standard text", target: "20px", button: "text-[20px]" },
  { label: "Larger text", target: "23px", button: "text-[26px]" },
];

/** Changes the reading size of the element with the given id. */
export function TextSize({ targetId }: { targetId: string }) {
  const [size, setSize] = useState(1);

  const choose = (index: number) => {
    setSize(index);
    document.getElementById(targetId)?.style.setProperty("font-size", SIZES[index].target);
  };

  return (
    <div role="group" aria-label="Text size" className="mt-5 flex items-center gap-1 border-t border-rule pt-3.5">
      {SIZES.map((entry, i) => (
        <button
          key={entry.label}
          type="button"
          onClick={() => choose(i)}
          aria-pressed={size === i}
          aria-label={entry.label}
          className={`size-11 border border-rule font-serif leading-none hover:border-ink aria-pressed:border-teal aria-pressed:bg-teal aria-pressed:text-white ${entry.button}`}
        >
          A
        </button>
      ))}
    </div>
  );
}
