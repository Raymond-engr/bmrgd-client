// The shape public pages work with, and how it is built from the API's
// records (or from the sample records, which use the same shape).
import type { Issue, PublishedArticle, Volume } from "@/services/api";
import { articleTypeLabel, JOURNAL_NAME, numberWord } from "./journal";

/** Fields the API does not send yet. The sample data fills them. */
export interface PublicExtras {
  /** A marked stand-in for a paper the editors have not supplied. */
  placeholder?: boolean;
  /** Label shown instead of the article type, for grouped placeholders. */
  typeLabel?: string;
  /** Picture of the first printed page, used under the magnifying lens. */
  firstPageImage?: string;
  pdfSize?: string;
  /** Author list exactly as printed, when it differs from the article page. */
  byline?: string;
  /** Affiliation numbers for each author, in author order. */
  authorMarks?: number[];
  correspondingEmail?: string;
  correspondingOrcid?: string;
  runningTitle?: string;
}

export type PublicArticle = Pick<
  PublishedArticle,
  | "_id" | "title" | "abstract" | "keywords" | "articleType" | "publishDate"
  | "pages" | "doi" | "affiliations" | "correspondingAuthor" | "pdfFile" | "pdfUrl"
> & {
  author?: { name: string; email?: string; orcid?: string };
  coAuthors?: { name: string }[];
  volume?: Volume | string;
  issue?: Issue | string;
} & PublicExtras;

export interface IssueMeta {
  id: string;
  volumeId: string;
  volumeNumber: number;
  number: number;
  year: number;
  month: string;
  /** "August 2026" */
  label: string;
  publishDate: string;
  articleCount: number;
}

export interface Paper extends PublicExtras {
  id: string;
  title: string;
  abstract: string;
  keywords: string[];
  type: string;
  typeName: string;
  authors: string[];
  byline: string;
  affiliations: string[];
  correspondingAuthor?: string;
  publishDate: string;
  pages?: { start: number; end: number };
  pdfUrl?: string;
  doi?: string;
  issue?: IssueMeta;
}

const date = (iso: string) => new Date(iso);

export const formatDate = (iso: string): string =>
  date(iso).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });

const monthName = (iso: string): string =>
  date(iso).toLocaleDateString("en-GB", { month: "long", timeZone: "UTC" });

export function toIssueMeta(issue: Issue, volume?: Volume): IssueMeta {
  const owner = volume ?? (typeof issue.volume === "object" ? issue.volume : undefined);
  const year = owner?.year ?? date(issue.publishDate).getUTCFullYear();
  // Search results name an issue without its date, so it goes by its numbers.
  const month = issue.publishDate ? monthName(issue.publishDate) : "";
  const volumeNumber = owner?.volumeNumber ?? 1;
  return {
    id: issue._id,
    volumeId: owner?._id ?? (typeof issue.volume === "string" ? issue.volume : ""),
    volumeNumber,
    number: issue.issueNumber,
    year,
    month,
    label: month ? `${month} ${year}` : `Volume ${volumeNumber}, Number ${issue.issueNumber}`,
    publishDate: issue.publishDate ?? "",
    articleCount: issue.articleCount ?? 0,
  };
}

export function toPaper(article: PublicArticle, issue?: IssueMeta): Paper {
  const authors = [article.author?.name, ...(article.coAuthors ?? []).map((a) => a.name)].filter(
    (name): name is string => Boolean(name),
  );
  const ownIssue =
    issue ??
    (typeof article.issue === "object" && article.issue
      ? toIssueMeta(article.issue, typeof article.volume === "object" ? article.volume : undefined)
      : undefined);

  // The main author's own address and ORCID, when they are the one to write to
  const corresponding =
    article.correspondingAuthor && article.correspondingAuthor === article.author?.name ? article.author : undefined;

  return {
    id: article._id,
    title: article.title,
    abstract: article.abstract ?? "",
    keywords: article.keywords ?? [],
    type: article.articleType,
    typeName: article.typeLabel ?? articleTypeLabel(article.articleType),
    authors,
    byline: article.byline ?? authors.join(", "),
    affiliations: article.affiliations ?? [],
    correspondingAuthor: article.correspondingAuthor,
    correspondingEmail: article.correspondingEmail ?? corresponding?.email,
    correspondingOrcid: article.correspondingOrcid ?? corresponding?.orcid,
    publishDate: article.publishDate,
    pages: article.pages,
    pdfUrl: article.pdfUrl || article.pdfFile || undefined,
    doi: article.doi,
    issue: ownIssue,
    placeholder: article.placeholder,
    typeLabel: article.typeLabel,
    firstPageImage: article.firstPageImage,
    pdfSize: article.pdfSize,
    authorMarks: article.authorMarks,
    runningTitle: article.runningTitle,
  };
}

export const issueHref = (issue: IssueMeta, currentIssueId?: string): string =>
  issue.id === currentIssueId ? "/current-issue" : `/archives/${issue.volumeId}/${issue.id}`;

export const paperHref = (paper: { id: string }): string => `/articles/${paper.id}`;

export const pageRange = (paper: Paper): string | null =>
  paper.pages ? `${paper.pages.start} to ${paper.pages.end}` : null;

export const pdfLabel = (paper: Paper): string => (paper.pdfSize ? `PDF, ${paper.pdfSize}` : "PDF");

/** "Sylvester Aghahowa and seven others" */
export function shortByline(authors: string[]): string {
  if (authors.length <= 2) return authors.join(" and ");
  return `${authors[0]} and ${numberWord(authors.length - 1)} others`;
}

/** "Sylvester Aghahowa" -> "Aghahowa, S."; "SE Aghahowa" -> "Aghahowa, S.E." */
function citationName(name: string): string {
  const parts = name.replace(/,?\s+(PhD|FRCS)$/i, "").trim().split(/\s+/);
  const surname = parts.pop() ?? name;
  const initials = parts
    .flatMap((part) => (/^[A-Z.]{1,4}$/.test(part) ? part.replace(/\./g, "").split("") : [part[0]]))
    .map((letter) => `${letter}.`)
    .join("");
  return initials ? `${surname}, ${initials}` : surname;
}

/** The parts of a Harvard reference, so the page can italicise the right ones. */
export function citationParts(paper: Paper) {
  const [first, second, ...rest] = paper.authors;
  let authors = first ? citationName(first) : JOURNAL_NAME;
  if (rest.length) authors += " et al.";
  else if (second) authors += ` and ${citationName(second)}`;

  return {
    authors,
    year: date(paper.publishDate).getUTCFullYear(),
    title: paper.title,
    journal: JOURNAL_NAME,
    issue: paper.issue ? `${paper.issue.volumeNumber}(${paper.issue.number})` : "",
    pages: paper.pages ? `pp. ${paper.pages.start}-${paper.pages.end}` : "",
  };
}

export function citationText(paper: Paper): string {
  const c = citationParts(paper);
  const tail = [c.journal, c.issue, c.pages].filter(Boolean).join(", ");
  return `${c.authors} (${c.year}) '${c.title}', ${tail}.`;
}

export function risRecord(paper: Paper): string {
  const lines = [
    "TY  - JOUR",
    ...paper.authors.map((author) => `AU  - ${author}`),
    `TI  - ${paper.title}`,
    `JO  - ${JOURNAL_NAME}`,
    `PY  - ${date(paper.publishDate).getUTCFullYear()}`,
    `DA  - ${paper.publishDate.slice(0, 10).replace(/-/g, "/")}`,
    paper.issue && `VL  - ${paper.issue.volumeNumber}`,
    paper.issue && `IS  - ${paper.issue.number}`,
    paper.pages && `SP  - ${paper.pages.start}`,
    paper.pages && `EP  - ${paper.pages.end}`,
    paper.doi && `DO  - ${paper.doi}`,
    "ER  - ",
  ].filter(Boolean);
  return `${lines.join("\r\n")}\r\n`;
}

/** Splits "Background: ... Method: ..." into labelled paragraphs. */
export function abstractSections(abstract: string): { heading?: string; text: string }[] {
  const pattern = /(?:^|\n|(?<=\.\s))(Background|Aim|Methodology|Methods?|Results?|Conclusions?)\s*:\s*/g;
  const marks = [...abstract.matchAll(pattern)];
  if (!marks.length) {
    return abstract.split(/\n+/).filter(Boolean).map((text) => ({ text: text.trim() }));
  }
  const lead = abstract.slice(0, marks[0].index).trim();
  const sections = marks.map((mark, i) => ({
    heading: mark[1],
    text: abstract.slice(mark.index + mark[0].length, marks[i + 1]?.index).trim(),
  }));
  return lead ? [{ text: lead }, ...sections] : sections;
}

/** The journal appears every February and August from 2027. */
export function nextIssueLabel(current?: Pick<IssueMeta, "year" | "month"> | null): string {
  if (!current || current.year < 2027) return "February 2027";
  return current.month === "February" ? `August ${current.year}` : `February ${current.year + 1}`;
}

/** "BMRGD-Biomedical Journal, 2026; 1(2)" */
export const issueRunningHead = (issue: IssueMeta): string =>
  `${JOURNAL_NAME}, ${issue.year}; ${issue.volumeNumber}(${issue.number})`;
