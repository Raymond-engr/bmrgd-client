"use client";

import { useEffect, useState } from "react";
import { toPaper, type Paper, type PublicArticle } from "@/lib/paper";
import { searchPapers, toHit, type SearchHit } from "@/lib/search";
import { publicationApi } from "@/services/api";

export interface SearchFilters {
  query: string;
  type?: string;
  issueId?: string;
}

interface State {
  key: string;
  hits: SearchHit[];
  failed: boolean;
}

/**
 * Searches the sample papers in the browser when they are given, and the API
 * otherwise. Pass null for filters to search nothing.
 */
export function useSearch(index: Paper[] | null, filters: SearchFilters | null) {
  const [state, setState] = useState<State>({ key: "", hits: [], failed: false });
  const [attempt, setAttempt] = useState(0);

  const query = filters?.query.trim() ?? "";
  const type = filters?.type ?? "";
  const issueId = filters?.issueId ?? "";
  const active = filters !== null;
  const key = JSON.stringify([query, type, issueId, attempt]);

  useEffect(() => {
    if (index || !active) return;
    let stale = false;
    const timer = setTimeout(async () => {
      try {
        const response = await publicationApi.searchArticles({
          query,
          limit: 50,
          articleType: type || undefined,
          issueId: issueId || undefined,
        });
        const articles: PublicArticle[] = response.data ?? [];
        if (!stale) setState({ key, hits: articles.map((a) => toHit(toPaper(a), query)), failed: false });
      } catch {
        if (!stale) setState({ key, hits: [], failed: true });
      }
    }, 300);
    return () => {
      stale = true;
      clearTimeout(timer);
    };
  }, [index, active, query, type, issueId, key]);

  if (index) {
    const hits = active
      ? searchPapers(index, query).filter(
          ({ paper }) => (!type || paper.type === type) && (!issueId || paper.issue?.id === issueId),
        )
      : [];
    return { hits, loading: false, failed: false, retry: () => {} };
  }

  return {
    hits: state.hits,
    loading: active && state.key !== key,
    failed: active && state.key === key && state.failed,
    retry: () => setAttempt((n) => n + 1),
  };
}
