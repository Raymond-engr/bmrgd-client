import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/env";
import { getIssue, getIssues } from "@/lib/publicData";

const PAGES = ["", "/current-issue", "/archives", "/search", "/for-authors", "/submit", "/about", "/editorial-board", "/contact", "/policies"];

export const revalidate = 3600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const fixed = PAGES.map((path) => ({ url: `${SITE_URL}${path}` }));
  try {
    const issues = await getIssues();
    const entries = await Promise.all(issues.map((issue) => getIssue(issue.volumeId, issue.id)));
    return [
      ...fixed,
      ...issues.map((issue) => ({
        url: `${SITE_URL}/archives/${issue.volumeId}/${issue.id}`,
        lastModified: issue.publishDate,
      })),
      ...entries.flatMap((entry) =>
        (entry?.papers ?? [])
          .filter((paper) => !paper.placeholder)
          .map((paper) => ({ url: `${SITE_URL}/articles/${paper.id}`, lastModified: paper.publishDate })),
      ),
    ];
  } catch {
    // The API is unreachable. List the pages that do not depend on it.
    return fixed;
  }
}
