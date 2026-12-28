import type { Metadata } from "next";
import Image from "next/image";
import { BoardDirectory } from "@/components/board/BoardDirectory";
import { PageHeading } from "@/components/public/PageHeading";
import { h2, link } from "@/components/public/styles";
import { PageShell } from "@/components/site/PageShell";
import { ADVISERS, BOARD_SIZE, EDITORS, HOME_UNIVERSITY, STAFF } from "@/data/board";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Editorial board",
  description: "The editors, advisers and board members of the journal.",
  alternates: { canonical: "/editorial-board" },
};

const split = "grid gap-[22px] desk:grid-cols-[250px_minmax(0,1fr)] desk:gap-10";

export default function EditorialBoardPage() {
  return (
    <PageShell title="Editorial board" current="/editorial-board">
      <div className="wrap py-14">
        <PageHeading title="Editorial board">
          {BOARD_SIZE} scholars and practitioners guide the journal. Most work at the {HOME_UNIVERSITY}. Others join
          from Ekpoma, Awka, Abuja, Lagos, the Niger Delta and the United States.
        </PageHeading>
      </div>

      <section className="wrap pb-16">
        <div className="grid items-end gap-9 desk:grid-cols-[7fr_6fr] desk:gap-14">
          {EDITORS.map((editor, i) => (
            <div
              key={editor.name}
              className={cn(
                "grid grid-cols-[minmax(0,150px)_minmax(0,1fr)] items-end gap-[18px] tab:gap-[26px]",
                i === 0 ? "tab:grid-cols-[minmax(0,270px)_minmax(0,1fr)]" : "tab:grid-cols-[minmax(0,200px)_minmax(0,1fr)]",
              )}
            >
              <Image src={editor.photo} alt={editor.name} width={344} height={400} sizes="270px" priority className="aspect-[43/50] h-auto w-full object-cover" />
              <div className="border-t border-ink pt-3">
                <h2 className="text-[21px] font-semibold leading-tight tracking-[-0.01em] tab:text-[25px]">{editor.name}</h2>
                <p className="mt-1.5 text-base leading-[1.45] text-soft wrap-anywhere tab:text-lg">
                  {editor.role}
                  <br />
                  {editor.discipline}
                  <br />
                  {HOME_UNIVERSITY}
                  {editor.email && (
                    <>
                      <br />
                      <a href={`mailto:${editor.email}`} className={link}>
                        {editor.email}
                      </a>
                    </>
                  )}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section data-run="Editorial advisers" className="bg-tint">
        <div className={cn(split, "wrap pt-[52px] pb-14")}>
          <h2 className={h2}>Editorial advisers</h2>
          <ul className="grid grid-cols-[repeat(auto-fit,minmax(min(150px,42%),1fr))] gap-5">
            {ADVISERS.map((adviser) => (
              <li key={adviser.name}>
                <Image src={adviser.photo} alt={adviser.name} width={344} height={400} sizes="(min-width: 761px) 230px, 45vw" className="aspect-[43/50] h-auto w-full object-cover" />
                <h3 className="mt-3 text-lg font-semibold leading-tight">{adviser.name}</h3>
                <p className="mt-[3px] text-base leading-[1.35] text-soft">{adviser.discipline}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="members" data-run="Board members" className="wrap pt-16 pb-[72px]">
        <BoardDirectory />
      </section>

      <section className="wrap pb-[84px]">
        <div className={cn(split, "border-t border-ink pt-7")}>
          <h2 className="font-sans text-[22px] font-extrabold leading-tight">Journal staff</h2>
          <p className="max-w-[34em] text-xl leading-[1.55]">
            {STAFF.slice(0, -1).join(", ")} and {STAFF.at(-1)}
          </p>
        </div>
      </section>
    </PageShell>
  );
}
