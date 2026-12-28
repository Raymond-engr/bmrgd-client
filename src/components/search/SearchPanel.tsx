"use client";

import Link from "next/link";
import { useState } from "react";
import { inputClasses, labelClasses } from "@/components/form/Field";
import { ErrorState, LoadingState } from "@/components/public/States";
import { link } from "@/components/public/styles";
import { ARTICLE_TYPES } from "@/lib/journal";
import type { IssueMeta, Paper } from "@/lib/paper";
import { paperCount } from "@/lib/search";
import { cn } from "@/lib/utils";
import { SearchResults } from "./SearchResults";
import { useSearch } from "./useSearch";

/** The search page: results follow the box and the two filters. */
export function SearchPanel({ index, issues, initialQuery }: { index: Paper[] | null; issues: IssueMeta[]; initialQuery: string }) {
  const [query, setQuery] = useState(initialQuery);
  const [type, setType] = useState("");
  const [issueId, setIssueId] = useState("");
  const { hits, loading, failed, retry } = useSearch(index, { query, type, issueId });

  const label = cn(labelClasses, "text-[15px]");
  const control = cn(inputClasses, "mt-1.5 min-h-12 py-0 text-lg");

  return (
    <>
      <form role="search" className="grid gap-3.5 tab:flex tab:flex-wrap tab:items-end" onSubmit={(event) => event.preventDefault()}>
        <label className={cn(label, "tab:max-w-[520px] tab:flex-[1_1_320px]")}>
          Title, author or keyword
          <input type="search" value={query} onChange={(event) => setQuery(event.target.value)} className={control} />
        </label>
        <label className={cn(label, "tab:w-56")}>
          Type
          <select value={type} onChange={(event) => setType(event.target.value)} className={control}>
            <option value="">Every type</option>
            {ARTICLE_TYPES.map((t) => (
              <option key={t.value} value={t.value}>
                {t.label}
              </option>
            ))}
          </select>
        </label>
        <label className={cn(label, "tab:w-56")}>
          Issue
          <select value={issueId} onChange={(event) => setIssueId(event.target.value)} className={control}>
            <option value="">Every issue</option>
            {issues.map((issue) => (
              <option key={issue.id} value={issue.id}>
                {issue.label}
              </option>
            ))}
          </select>
        </label>
      </form>

      <p role="status" className="mt-7 mb-3 italic">
        {loading ? "Searching…" : failed ? "" : paperCount(hits.length)}
      </p>

      {failed ? (
        <ErrorState message="The search did not go through. Check your connection and try again." onRetry={retry} />
      ) : loading ? (
        <LoadingState label="Searching" />
      ) : (
        <>
          <SearchResults hits={hits} />
          {!hits.length && (
            <p className="mt-3.5">
              <Link href="/archives" className={link}>
                Look through the archive instead
              </Link>
            </p>
          )}
        </>
      )}
    </>
  );
}
