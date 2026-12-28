import type { ReviewTally } from "@/services/api";

function verdict({ inFavour, against, required, recommendation }: ReviewTally) {
  if (recommendation === "publishable") return "Recommends publishing";
  if (recommendation === "not_publishable") return "Recommends not publishing";
  const missing = required - inFavour - against;
  if (missing <= 0) return "Evenly split";
  return `Waiting for ${missing} ${missing === 1 ? "review" : "reviews"}`;
}

/** How the reviews stand: the count for and against, then what that adds up to. */
export function Tally({ tally }: { tally: ReviewTally }) {
  return (
    <div className="text-sm">
      <p className="font-medium text-ink">
        {tally.inFavour} for, {tally.against} against, of {tally.required}
      </p>
      <p className={tally.recommendation === "not_publishable" ? "text-red-700" : "text-soft"}>
        {verdict(tally)}
      </p>
    </div>
  );
}
