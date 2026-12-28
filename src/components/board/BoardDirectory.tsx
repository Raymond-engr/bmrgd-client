"use client";

import { useState } from "react";
import { inputClasses, labelClasses } from "@/components/form/Field";
import { h2 } from "@/components/public/styles";
import { BOARD_FIELDS, HOME_UNIVERSITY, LISTED_MEMBERS, type BoardMember } from "@/data/board";
import { cn } from "@/lib/utils";

const matches = (person: BoardMember, query: string) =>
  `${person.name} ${person.department} ${person.institution}`.toLowerCase().includes(query);

/** The members by field, with search. On phones each field folds away. */
export function BoardDirectory() {
  const [query, setQuery] = useState("");
  const [field, setField] = useState("");
  const [shown, setShown] = useState<Record<string, boolean>>({ [BOARD_FIELDS[0].field]: true });

  const word = query.trim().toLowerCase();
  const filtering = Boolean(word || field);
  const groups = BOARD_FIELDS.filter((group) => !field || group.field === field)
    .map((group) => ({ ...group, people: group.people.filter((person) => !word || matches(person, word)) }))
    .filter((group) => group.people.length);
  const total = groups.reduce((sum, group) => sum + group.people.length, 0);

  const count = !filtering ? `All ${LISTED_MEMBERS} members` : total === 1 ? "1 person" : `${total} people`;
  const label = cn(labelClasses, "text-[15px]");
  const control = cn(inputClasses, "mt-1.5 min-h-12 py-0 text-lg");

  return (
    <>
      <h2 className={h2}>Board members</h2>
      <div className="mt-[22px] grid gap-3.5 tab:flex tab:flex-wrap tab:items-end">
        <label className={cn(label, "tab:max-w-[460px] tab:flex-[1_1_260px]")}>
          Name or department
          <input type="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Try nursing, or Osagie" className={control} />
        </label>
        <label className={cn(label, "tab:w-80")}>
          Field
          <select value={field} onChange={(event) => setField(event.target.value)} className={control}>
            <option value="">Every field</option>
            {BOARD_FIELDS.map((group) => (
              <option key={group.field} value={group.field}>
                {group.field}
              </option>
            ))}
          </select>
        </label>
        <p aria-live="polite" className="italic tab:pb-[11px]">
          {count}
        </p>
      </div>
      <p className="mt-4 mb-4 text-[17px] text-soft tab:mb-0">
        Members are at the {HOME_UNIVERSITY} unless another institution is named.
      </p>

      {groups.map((group, i) => {
        const open = filtering || Boolean(shown[group.field]);
        const listId = `board-${i}`;
        return (
          <div key={group.field} className="grid tab:gap-3 tab:pt-11 desk:grid-cols-[250px_minmax(0,1fr)] desk:gap-10">
            <h3 className="font-sans text-[22px] font-extrabold leading-tight tracking-[-0.01em]">
              <span className="max-tab:hidden">{group.field}</span>
              <button
                type="button"
                onClick={() => setShown((now) => ({ ...now, [group.field]: !now[group.field] }))}
                aria-expanded={open}
                aria-controls={listId}
                className="flex min-h-[58px] w-full items-center justify-between gap-4 border-t border-ink text-left text-[21px] leading-[1.2] hover:text-red tab:hidden"
              >
                <span>{group.field}</span>
                <span className="whitespace-nowrap text-base font-medium text-soft">
                  {open ? "Close" : `${group.people.length} members`}
                </span>
              </button>
            </h3>
            <ul id={listId} className={cn("grid content-start gap-x-12 max-tab:pb-[22px] tab:grid-cols-2", !open && "max-tab:hidden")}>
              {group.people.map((person) => (
                <li key={person.name} className="border-t border-rule pt-[11px] pb-3">
                  <h4 className="text-[19px] font-semibold leading-[1.3]">{person.name}</h4>
                  <p className="text-[17px] leading-[1.4] text-soft">
                    {person.department}
                    {person.institution !== HOME_UNIVERSITY && `, ${person.institution}`}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        );
      })}
      {!total && <p className="pt-9 text-[22px]">No one matches that. Try a surname, or part of a department.</p>}
    </>
  );
}
