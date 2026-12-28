import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";
import printed from "../../../public/images/printed-journal.webp";
import { button } from "./styles";

/** The "Send us your paper" column beside issue listings. */
export function SubmitAside({
  nextIssue,
  figure,
  className,
}: {
  nextIssue: string;
  /** Replaces the picture of the printed journal. */
  figure?: React.ReactNode;
  className?: string;
}) {
  return (
    <aside
      className={cn(
        "grid grid-cols-[96px_1fr] content-start gap-x-[18px] self-start border-t border-ink pt-7",
        "tab:grid-cols-[130px_1fr] tab:gap-x-6",
        "desk:block desk:border-t-0 desk:border-l desk:border-rule desk:pt-0 desk:pl-8",
        className,
      )}
    >
      <div className="row-span-3 desk:mb-[34px]">
        {figure ?? (
          <Image
            src={printed}
            alt="Printed copy of the Biomedical Journal"
            sizes="176px"
            className="h-auto w-24 drop-shadow-[0_10px_14px_rgba(15,55,67,0.28)] tab:w-[130px] desk:w-44"
          />
        )}
      </div>
      <div>
        <h3 className="font-sans text-xl font-bold leading-tight">Send us your paper</h3>
        <p className="mt-2 mb-[18px] text-[17px] leading-normal">
          We publish twice a year, in February and August. The next issue is {nextIssue}.
        </p>
      </div>
      <div className="col-span-2 max-desk:mt-[18px]">
        <Link href="/for-authors" className={cn(button({ variant: "line" }), "w-full")}>
          Author guidelines
        </Link>
      </div>
    </aside>
  );
}
