// Facts about the journal. Pages read them from here so they stay in step.
// Items the editors have not supplied stay as marked placeholders.

export const JOURNAL_NAME = "BMRGD-Biomedical Journal";
export const PUBLISHER = "Biomedical Research Group for Development";
export const TAGLINE = `Official Journal of the ${PUBLISHER}`;
export const EDITOR_IN_CHIEF = "Professor S.E. Aghahowa";
export const EDITOR_EMAIL = "se-aghahowa@uniben.edu";
export const JOURNAL_EMAIL = "bmrgdbiomedicaljournal@uniben.edu";
export const ISSN_PLACEHOLDER = "[to be added]";
export const DOI_PLACEHOLDER = "[to be added]";

export const PHONES = [
  { label: "+234 805 521 9550", href: "tel:+2348055219550" },
  { label: "+234 803 315 4269", href: "tel:+2348033154269" },
  { label: "+44 7852 362031", href: "tel:+447852362031" },
];

export const OFFICE_ADDRESS =
  "Department of Pharmacology and Toxicology, University of Benin, Benin City, Nigeria";

export const LICENCE = {
  name: "CC BY-NC 4.0",
  url: "https://creativecommons.org/licenses/by-nc/4.0/",
};

/** Number of reviewers who read each paper. */
export const REVIEWER_COUNT = 3;
/** Favourable reports needed out of REVIEWER_COUNT. */
export const FAVOURABLE_REVIEWS = 2;

const NUMBER_WORDS = [
  "zero", "one", "two", "three", "four", "five", "six", "seven", "eight",
  "nine", "ten", "eleven", "twelve", "thirteen", "fourteen", "fifteen",
  "sixteen", "seventeen", "eighteen", "nineteen", "twenty",
];

export const numberWord = (n: number): string => NUMBER_WORDS[n] ?? String(n);

export const capitalise = (s: string): string => s.charAt(0).toUpperCase() + s.slice(1);

export const FEE_NIGERIA = "₦60,000";
export const FEE_ABROAD = "$150";
export const ABSTRACT_WORD_LIMIT = 250;
export const MAX_UPLOAD_MB = 10;

export const ARTICLE_TYPES = [
  { value: "research_article", label: "Original article" },
  { value: "review_article", label: "Review" },
  { value: "short_communication", label: "Short communication" },
  { value: "case_report", label: "Case report" },
] as const;

export const FEE_LABELS = { not_due: "Not due", due: "Due", paid: "Paid", waived: "Waived" } as const;

export type ArticleType = (typeof ARTICLE_TYPES)[number]["value"];

export const articleTypeLabel = (value?: string): string =>
  ARTICLE_TYPES.find((type) => type.value === value)?.label ?? "Article";
