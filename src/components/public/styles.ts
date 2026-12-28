import { cva } from "class-variance-authority";

/** A link in running text. */
export const link =
  "text-teal underline decoration-1 underline-offset-[0.2em] hover:text-red";

/** A text button that reads as a link. */
export const textButton =
  "min-h-11 text-left text-teal underline decoration-1 underline-offset-[0.2em] hover:text-red";

/** An entry in the row of actions under a paper. */
export const actionLink =
  "inline-flex min-h-11 items-center text-teal underline decoration-1 underline-offset-[0.25em] hover:text-red";

/** A title that links to its paper or issue. */
export const titleLink =
  "text-ink no-underline decoration-1 hover:text-red hover:underline";

export const h1 =
  "font-sans font-[850] text-[clamp(38px,5vw,62px)] leading-[1.02] tracking-[-0.03em] text-balance";

export const h2 =
  "font-sans font-extrabold text-[28px] leading-[1.12] tracking-[-0.015em] text-balance tab:text-[32px]";

export const lead = "mt-[18px] max-w-[35em] text-[23px] leading-[1.45]";

export const meta = "mt-[5px] text-[17px] leading-normal text-soft";

export const kind = "font-sans text-[0.92em] font-[650] text-red";

export const button = cva(
  "inline-flex items-center justify-center border text-center font-sans font-[650] no-underline active:translate-y-px disabled:cursor-wait disabled:opacity-70",
  {
    variants: {
      variant: {
        solid: "border-teal bg-teal text-white hover:bg-teal-deep hover:text-white",
        line: "border-teal bg-white text-teal hover:bg-tint hover:text-teal",
        cream: "border-cream bg-cream text-teal-deep hover:border-white hover:bg-white hover:text-teal-deep",
        red: "border-red bg-red text-white hover:bg-teal-deep hover:text-white",
        soon: "cursor-default border-dashed border-dash bg-white text-ph active:translate-y-0",
      },
      size: {
        default: "min-h-12 px-[22px] text-base",
        large: "min-h-[54px] px-7 text-lg",
      },
    },
    defaultVariants: { variant: "solid", size: "default" },
  },
);
