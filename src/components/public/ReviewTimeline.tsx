import { capitalise, numberWord, REVIEWER_COUNT } from "@/lib/journal";
import { cn } from "@/lib/utils";

// Nine week columns. start and width are in weeks; quickest is the share of
// the bar that the shortest time fills.
const STAGES = [
  { name: "Editors read it", start: 0, width: 1, quickest: 43, time: "3 to 7 days" },
  { name: "Plagiarism check", start: 1, width: 1, quickest: 29, time: "2 to 7 days" },
  { name: `${capitalise(numberWord(REVIEWER_COUNT))} experts review it`, start: 2, width: 4, quickest: 50, time: "2 to 4 weeks" },
  { name: "You make corrections", start: 6, width: 2, quickest: 50, time: "1 to 2 weeks", yours: true, labelBefore: true },
  { name: "Final decision", start: 8, width: 1, quickest: 71, time: "5 to 7 days", labelBefore: true },
];

const WEEKS = 9;
const percent = (weeks: number) => `${((weeks / WEEKS) * 100).toFixed(2)}%`;

export function ReviewTimeline() {
  return (
    <div>
      <div aria-hidden="true" className="grid grid-cols-9 pb-1.5 font-sans text-[13px] tabular-nums text-soft tab:ml-[262px] tab:text-sm">
        {Array.from({ length: WEEKS }, (_, i) => (
          <span key={i}>
            <span className="hidden tab:inline">{i === 0 && "Week "}</span>
            {i + 1}
          </span>
        ))}
      </div>
      <dl className="border-b border-tint-rule">
        {STAGES.map((stage) => (
          <div key={stage.name} className="grid min-h-16 items-center border-t border-tint-rule pt-2.5 tab:grid-cols-[230px_minmax(0,1fr)] tab:gap-x-8 tab:pt-0">
            <dt className="font-sans text-[17px] font-[650] leading-[1.3] tab:py-2.5">{stage.name}</dt>
            <dd className="relative h-[50px] bg-[linear-gradient(90deg,#c5d3d6_1px,transparent_1px)] bg-[length:11.111%_100%] tab:h-16">
              <div
                className={cn("absolute top-2 h-[30px] tab:top-3.5 tab:h-9", stage.yours ? "bg-[#cc8e90]" : "bg-dash")}
                style={{ left: percent(stage.start), width: percent(stage.width) }}
              >
                <i className={cn("block h-full", stage.yours ? "bg-red" : "bg-teal")} style={{ width: `${stage.quickest}%` }} />
                <em
                  className={cn(
                    "absolute top-1/2 -translate-y-1/2 whitespace-nowrap font-sans text-sm not-italic tab:text-[15px]",
                    stage.labelBefore ? "right-[calc(100%+10px)]" : "left-[calc(100%+10px)]",
                  )}
                >
                  {stage.time}
                </em>
              </div>
            </dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
