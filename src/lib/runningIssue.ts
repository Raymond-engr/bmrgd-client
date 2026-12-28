import { cache } from "react";
import { API_URL, USE_SAMPLE_DATA } from "./env";
import { toIssueMeta, type IssueMeta } from "./paper";
import { sampleIssues } from "./sample-data/issues";
import type { Issue } from "@/services/api";

/**
 * The current issue, for the running head only. Unlike getCurrentIssue it
 * never fails a page: fixed pages such as About must render without the API.
 */
export const getRunningIssue = cache(async (): Promise<IssueMeta | null> => {
  if (USE_SAMPLE_DATA) return toIssueMeta(sampleIssues[0]);
  try {
    const response = await fetch(`${API_URL}/publication/current-issue`, {
      next: { revalidate: 3600 },
      signal: AbortSignal.timeout(5000),
    });
    const body = (await response.json()) as { data?: { issue?: Issue } };
    return response.ok && body.data?.issue ? toIssueMeta(body.data.issue) : null;
  } catch {
    return null;
  }
});
