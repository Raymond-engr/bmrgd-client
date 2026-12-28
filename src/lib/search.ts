import type { Paper } from "./paper";

export interface SearchHit {
  paper: Paper;
  before: string;
  match: string;
  after: string;
}

const plain = (abstract: string) =>
  abstract.replace(/(^|\n|\. )(Background|Aim|Methodology|Methods?|Results?|Conclusions?):\s*/g, "$1").replace(/\s+/g, " ");

/** Cuts a short passage of the abstract around the first match. */
export function toHit(paper: Paper, query: string): SearchHit {
  const text = plain(paper.abstract);
  const word = query.trim().toLowerCase();
  const found = word ? text.toLowerCase().indexOf(word) : -1;
  const at = found >= 0 ? found : 0;
  const from = at > 70 ? text.indexOf(" ", at - 70) + 1 : 0;
  const end = at + (found >= 0 ? word.length : 0);
  const rest = text.slice(end, end + 150);
  return {
    paper,
    before: `${from ? "... " : ""}${text.slice(from, at)}`,
    match: text.slice(at, end),
    after: rest.length < 150 ? rest : `${rest.replace(/\s\S*$/, "")} ...`,
  };
}

export function searchPapers(papers: Paper[], query: string): SearchHit[] {
  const word = query.trim().toLowerCase();
  return papers
    .filter((paper) => {
      if (!word) return true;
      const haystack = [paper.title, paper.byline, paper.authors.join(" "), paper.keywords.join(" "), plain(paper.abstract), paper.doi ?? ""];
      return haystack.join(" ").toLowerCase().includes(word);
    })
    .map((paper) => toHit(paper, query));
}

export const paperCount = (n: number): string => (n === 1 ? "1 paper" : `${n} papers`);
