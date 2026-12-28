// Page metadata for one paper, including the tags Google Scholar reads.
import type { Metadata } from "next";
import { SITE_URL } from "./env";
import { JOURNAL_NAME, LICENCE, PUBLISHER } from "./journal";
import type { Paper } from "./paper";

export function articleMetadata(paper: Paper): Metadata {
  const description = paper.abstract.replace(/\s+/g, " ").slice(0, 160).trim();
  const path = `/articles/${paper.id}`;
  const date = paper.publishDate.slice(0, 10);
  const pdf = paper.pdfUrl ? new URL(paper.pdfUrl, SITE_URL).toString() : undefined;

  // Only tags with a real value are written. There is no ISSN or DOI yet.
  const tags: Record<string, string | string[] | undefined> = {
    citation_title: paper.title,
    citation_author: paper.authors,
    citation_publication_date: date.replace(/-/g, "/"),
    citation_online_date: date.replace(/-/g, "/"),
    citation_journal_title: JOURNAL_NAME,
    citation_publisher: PUBLISHER,
    citation_volume: paper.issue && String(paper.issue.volumeNumber),
    citation_issue: paper.issue && String(paper.issue.number),
    citation_firstpage: paper.pages && String(paper.pages.start),
    citation_lastpage: paper.pages && String(paper.pages.end),
    citation_doi: paper.doi,
    citation_pdf_url: pdf,
    citation_abstract_html_url: `${SITE_URL}${path}`,
    citation_keywords: paper.keywords.length ? paper.keywords.join("; ") : undefined,
    citation_abstract: paper.abstract || undefined,
    citation_language: "en",
    "DC.title": paper.title,
    "DC.creator": paper.authors,
    "DC.date": date,
    "DC.publisher": PUBLISHER,
    "DC.type": "Text",
    "DC.format": "application/pdf",
    "DC.identifier": paper.doi,
    "DC.rights": `${LICENCE.name} ${LICENCE.url}`,
  };

  return {
    title: paper.title,
    description,
    keywords: paper.keywords,
    authors: paper.authors.map((name) => ({ name })),
    alternates: { canonical: path },
    openGraph: {
      type: "article",
      title: paper.title,
      description,
      url: path,
      siteName: JOURNAL_NAME,
      publishedTime: paper.publishDate,
      authors: paper.authors,
      tags: paper.keywords,
      images: paper.firstPageImage ? [{ url: paper.firstPageImage }] : undefined,
    },
    other: Object.fromEntries(
      Object.entries(tags).filter((entry): entry is [string, string | string[]] => Boolean(entry[1]?.length)),
    ),
  };
}
