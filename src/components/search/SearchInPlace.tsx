"use client";

import { useState } from "react";
import { inputClasses, labelClasses } from "@/components/form/Field";
import { ErrorState, LoadingState } from "@/components/public/States";
import { button, textButton } from "@/components/public/styles";
import { paperCount } from "@/lib/search";
import type { Paper } from "@/lib/paper";
import { cn } from "@/lib/utils";
import { SearchResults } from "./SearchResults";
import { useSearch } from "./useSearch";

interface SearchInPlaceProps {
  index: Paper[] | null;
  label: string;
  placeholder?: string;
  className?: string;
}

/** A search box whose results appear underneath it. */
export function SearchInPlace({ index, label, placeholder, className }: SearchInPlaceProps) {
  const [draft, setDraft] = useState("");
  const [query, setQuery] = useState("");
  const { hits, loading, failed, retry } = useSearch(index, query ? { query } : null);

  return (
    <div className={className}>
      <form
        role="search"
        className="flex flex-col items-stretch gap-3.5 tab:flex-row tab:items-end"
        onSubmit={(event) => {
          event.preventDefault();
          setQuery(draft.trim());
        }}
      >
        <label className={cn(labelClasses, "text-[15px] tab:max-w-[460px] tab:flex-1")}>
          {label}
          <input
            type="search"
            value={draft}
            onChange={(event) => setDraft(event.target.value)}
            placeholder={placeholder}
            className={cn(inputClasses, "mt-1.5 min-h-12 text-lg")}
          />
        </label>
        <button type="submit" className={button()}>
          Search
        </button>
      </form>

      {query && (
        <div className="mt-8 animate-settle">
          <div className="mb-3 flex flex-wrap items-baseline gap-x-7 gap-y-1">
            <p role="status" className="italic">
              {loading ? "Searching…" : failed ? "" : `${paperCount(hits.length)} for “${query}”`}
            </p>
            <button
              type="button"
              className={textButton}
              onClick={() => {
                setQuery("");
                setDraft("");
              }}
            >
              Clear the search
            </button>
          </div>
          {failed ? (
            <ErrorState message="The search did not go through. Check your connection and try again." onRetry={retry} />
          ) : loading ? (
            <LoadingState label="Searching" />
          ) : (
            <SearchResults hits={hits} />
          )}
        </div>
      )}
    </div>
  );
}
