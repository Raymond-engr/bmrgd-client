"use client";

import Image from "next/image";
import type { CSSProperties, PointerEvent } from "react";
import figure from "../../../public/images/journal-figure.webp";

interface HeroLensProps {
  /** Picture of the first printed page. */
  image?: string;
  /** Typeset first page, used when there is no picture. */
  sheet?: React.ReactNode;
  alt: string;
}

// The page is A4 shaped, so its height is 1.4143 times its width.
const offset = (axis: "x" | "y") =>
  `calc(var(--l) / 2 - 9px - var(--${axis}) * var(--w)${axis === "y" ? " * 1.4143" : ""} * var(--z))`;

/** The first page of the newest paper under a magnifying glass. */
export function HeroLens({ image, sheet, alt }: HeroLensProps) {
  const look = (event: PointerEvent<HTMLDivElement>) => {
    const desk = event.currentTarget;
    const box = desk.getBoundingClientRect();
    const x = Math.min(0.97, Math.max(0.03, (event.clientX - box.left) / box.width));
    const y = Math.min(box.height, Math.max(0, event.clientY - box.top)) / (box.width * 1.4143);
    desk.style.setProperty("--x", x.toFixed(4));
    desk.style.setProperty("--y", y.toFixed(4));
  };

  return (
    <div
      onPointerMove={look}
      onPointerDown={look}
      className={[
        "relative h-[330px] w-(--w) touch-pan-y justify-self-center self-end",
        "[--x:0.47] [--y:0.19] [--w:min(350px,calc(100vw-40px))] [--l:158px] [--z:2.5]",
        "tab:h-[460px] tab:cursor-none tab:justify-self-auto tab:[--w:330px] tab:[--l:172px] tab:[--z:2.7]",
        "desk:h-[600px] desk:[--w:440px] desk:[--l:216px]",
      ].join(" ")}
    >
      <div className="absolute inset-0 overflow-hidden bg-white">
        {image ? (
          <Image src={image} alt={alt} width={900} height={1273} unoptimized priority className="h-auto w-(--w) max-w-none" />
        ) : (
          <div role="img" aria-label={alt}>
            {sheet}
          </div>
        )}
      </div>

      <div
        aria-hidden="true"
        className="pointer-events-none absolute size-(--l)"
        style={{
          left: "calc(var(--x) * var(--w) - var(--l) / 2)",
          top: "calc(var(--y) * var(--w) * 1.4143 - var(--l) / 2)",
        }}
      >
        <div className="absolute inset-0 overflow-hidden rounded-full border-[9px] border-[#b9bec0] bg-white shadow-[0_0_0_1px_#6e777a,0_16px_26px_rgba(15,55,67,0.4)]">
          <div
            className="absolute"
            style={
              image
                ? { left: offset("x"), top: offset("y"), width: "calc(var(--w) * var(--z))" }
                : ({ left: offset("x"), top: offset("y"), width: "var(--w)", transform: "scale(var(--z))", transformOrigin: "0 0" } as CSSProperties)
            }
          >
            {image ? (
              // The same file as the page underneath, drawn larger.
              <Image src={image} alt="" width={900} height={1273} unoptimized className="h-auto w-full max-w-none" />
            ) : (
              sheet
            )}
          </div>
          <div className="absolute inset-0 rounded-full shadow-[inset_0_0_0_1px_#5c6669,inset_0_8px_18px_rgba(20,36,42,0.28)]" />
        </div>
        {/* handle */}
        <span
          className="absolute top-full left-1/2 mt-2 -ml-2 h-[84px] w-4 rotate-[42deg] rounded-t-[3px] rounded-b-[9px] bg-[linear-gradient(#c9cdcf_0_24px,#33383a_24px)] tab:-ml-2.5 tab:h-[120px] tab:w-5"
          style={{ borderRadius: "3px 3px 9px 9px", transformOrigin: "50% calc(var(--l) / -2)" }}
        />
      </div>

      <Image
        src={figure}
        alt=""
        sizes="128px"
        className="pointer-events-none absolute right-[calc(100%-26px)] bottom-0 hidden h-auto w-32 max-w-none tab:block"
      />
    </div>
  );
}
