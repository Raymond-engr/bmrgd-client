import type { Issue, Volume } from "@/services/api";

const stamp = { createdAt: "2026-06-15T00:00:00.000Z", updatedAt: "2026-08-15T00:00:00.000Z" };

export const volumeOne: Volume = {
  _id: "volume-1",
  volumeNumber: 1,
  year: 2026,
  publishDate: "2026-06-15T00:00:00.000Z",
  isActive: true,
  ...stamp,
};

export const juneIssue: Issue = {
  _id: "june-2026",
  volume: volumeOne,
  issueNumber: 1,
  publishDate: "2026-06-15T00:00:00.000Z",
  isActive: true,
  ...stamp,
};

export const augustIssue: Issue = {
  _id: "august-2026",
  volume: volumeOne,
  issueNumber: 2,
  publishDate: "2026-08-15T00:00:00.000Z",
  isActive: true,
  ...stamp,
};

/** Newest first. */
export const sampleIssues: Issue[] = [augustIssue, juneIssue];
