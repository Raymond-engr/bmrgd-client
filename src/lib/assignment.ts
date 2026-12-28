import { REVIEWER_COUNT } from "@/lib/journal";
import type { EligibleReviewer, Manuscript } from "@/services/api";

/** The list endpoint leaves out `revisedFrom`, but a revision's number ends -R1, -R2. */
export const isRevision = (m: Manuscript) =>
  /-R\d+$/.test(m.manuscriptNumber ?? "");

/** A revision stays with no reviewers outside the editors until its copy is uploaded. */
export const waitingForCopy = (m: Manuscript) =>
  m.status === "under_review" &&
  // A revision is a new record; older ones were revised in place
  ((isRevision(m) && !m.originPdfFile) ||
    (!!m.revisedPdfFile && !m.originRevisedPdfFile));

export const canAssign = (m: Manuscript) =>
  ["submitted", "under_review"].includes(m.status) &&
  !waitingForCopy(m) &&
  (m.assignedReviewerCount ?? 0) < REVIEWER_COUNT;

/** The server refuses a reviewer who is not an editor when there is no copy without names. */
export function needsNoNames(
  m: Manuscript | null,
  mode: "auto" | "manual" | null,
  selected: string[],
  reviewers: EligibleReviewer[],
) {
  if (!m || !mode) return false;
  if (m.revisedPdfFile ? m.originRevisedPdfFile : m.originPdfFile) return false;
  return mode === "auto" || selected.some((id) => reviewers.find((r) => r._id === id)?.role !== "admin");
}
