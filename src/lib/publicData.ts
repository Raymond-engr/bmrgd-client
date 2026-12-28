// Data for the public pages, read on the server. With
// NEXT_PUBLIC_USE_SAMPLE_DATA=true it comes from lib/sample-data, otherwise
// from the same public endpoints as publicationApi in services/api.ts.
// (The axios instance there reads tokens from IndexedDB, which only exists in
// the browser, so server components use fetch.)
import { cache } from "react";
import { connection } from "next/server";
import type { Issue, Volume } from "@/services/api";
import { API_URL, USE_SAMPLE_DATA } from "./env";
import { toIssueMeta, toPaper, type IssueMeta, type Paper, type PublicArticle } from "./paper";
import { sampleArticles } from "./sample-data/articles";
import { sampleIssues } from "./sample-data/issues";

type ArchiveVolume = Volume & { issues?: Issue[] };

export interface IssueWithPapers {
  issue: IssueMeta;
  papers: Paper[];
}

/** Returns null for a 404. Any other failure reaches the page's error state. */
async function read<T>(path: string): Promise<T | null> {
  // Renders on request, so a build does not need the API to be running.
  await connection();
  const response = await fetch(`${API_URL}${path}`, {
    next: { revalidate: 300 },
    signal: AbortSignal.timeout(10000),
  });
  if (response.status === 404) return null;
  if (!response.ok) throw new Error(`Request for ${path} failed with status ${response.status}`);
  const body = (await response.json()) as { success: boolean; data?: T };
  if (!body.success) throw new Error(`Request for ${path} was not successful`);
  return body.data ?? null;
}

const sampleIssue = (issue: Issue): IssueWithPapers => {
  const papers = sampleArticles
    .filter((a) => typeof a.issue === "object" && a.issue._id === issue._id)
    .map((a) => toPaper(a));
  return {
    issue: { ...toIssueMeta(issue), articleCount: papers.filter((p) => !p.placeholder).length },
    papers,
  };
};

const byPage = (a: Paper, b: Paper) => (a.pages?.start ?? Infinity) - (b.pages?.start ?? Infinity);

/** Every published issue, newest first. */
export const getIssues = cache(async (): Promise<IssueMeta[]> => {
  if (USE_SAMPLE_DATA) return sampleIssues.map((issue) => sampleIssue(issue).issue);

  const volumes = (await read<ArchiveVolume[]>("/publication/archives")) ?? [];
  return volumes
    .flatMap((volume) => (volume.issues ?? []).map((issue) => toIssueMeta(issue, volume)))
    .sort((a, b) => b.publishDate.localeCompare(a.publishDate));
});

export const getCurrentIssue = cache(async (): Promise<IssueWithPapers | null> => {
  if (USE_SAMPLE_DATA) return sampleIssue(sampleIssues[0]);

  const data = await read<{ issue: Issue; articles: PublicArticle[] }>("/publication/current-issue");
  if (!data?.issue) return null;
  const volume =
    typeof data.issue.volume === "object"
      ? data.issue.volume
      : data.articles.map((a) => a.volume).find((v): v is Volume => typeof v === "object");
  const issue = toIssueMeta(data.issue, volume);
  return { issue, papers: data.articles.map((a) => toPaper(a, issue)).sort(byPage) };
});

export const getIssue = cache(async (volumeId: string, issueId: string): Promise<IssueWithPapers | null> => {
  if (USE_SAMPLE_DATA) {
    const issue = sampleIssues.find((i) => i._id === issueId);
    return issue && toIssueMeta(issue).volumeId === volumeId ? sampleIssue(issue) : null;
  }

  const issue = (await getIssues()).find((i) => i.id === issueId && i.volumeId === volumeId);
  if (!issue) return null;
  const articles =
    (await read<PublicArticle[]>(
      `/publication/volumes/${encodeURIComponent(volumeId)}/issues/${encodeURIComponent(issueId)}/articles`,
    )) ?? [];
  return { issue, papers: articles.map((a) => toPaper(a, issue)).sort(byPage) };
});

export const getPaper = cache(async (id: string): Promise<Paper | null> => {
  if (USE_SAMPLE_DATA) {
    const article = sampleArticles.find((a) => a._id === id && !a.placeholder);
    return article ? toPaper(article) : null;
  }
  const article = await read<PublicArticle>(`/publication/articles/${encodeURIComponent(id)}`);
  return article ? toPaper(article) : null;
});

/**
 * Sample mode only: every paper, so search can run in the browser. Against the
 * API, search calls /publication/articles/search instead and this is null.
 */
export const getSearchIndex = (): Paper[] | null =>
  USE_SAMPLE_DATA ? sampleArticles.filter((a) => !a.placeholder).map((a) => toPaper(a)) : null;
