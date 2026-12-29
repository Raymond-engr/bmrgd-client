// Fields, checks and upload body for the public submission form. The limits
// follow API-CONTRACT.md.
import { ABSTRACT_WORD_LIMIT, MAX_UPLOAD_MB, type ArticleType } from "./journal";

export interface CoAuthorDraft {
  key: number;
  name: string;
  email: string;
  department: string;
  institution: string;
}

export interface SubmissionDraft {
  articleType: ArticleType | "";
  title: string;
  abstract: string;
  keywords: string;
  name: string;
  email: string;
  phoneNumber: string;
  department: string;
  institution: string;
  orcid: string;
  coAuthors: CoAuthorDraft[];
  manuscriptFile: File | null;
  copyrightForm: File | null;
  agreed: boolean;
}

export const EMPTY_DRAFT: SubmissionDraft = {
  articleType: "",
  title: "",
  abstract: "",
  keywords: "",
  name: "",
  email: "",
  phoneNumber: "",
  department: "",
  institution: "",
  orcid: "",
  coAuthors: [],
  manuscriptFile: null,
  copyrightForm: null,
  agreed: false,
};

export const MANUSCRIPT_TYPES = [".doc", ".docx"];
export const COPYRIGHT_TYPES = [".doc", ".docx", ".pdf", ".jpg", ".jpeg", ".png"];

export const countWords = (text: string): number => text.trim().split(/\s+/).filter(Boolean).length;

export const splitKeywords = (text: string): string[] =>
  text.split(/[,;]/).map((word) => word.trim()).filter(Boolean);

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function fileError(file: File | null, types: string[], missing: string, wrongType: string): string | undefined {
  if (!file) return missing;
  if (!types.some((type) => file.name.toLowerCase().endsWith(type))) return wrongType;
  if (file.size > MAX_UPLOAD_MB * 1024 * 1024) return `This file is over ${MAX_UPLOAD_MB} MB. Choose a smaller one.`;
  return undefined;
}

/** A block that was added and never typed in. It is neither checked nor sent. */
const isBlank = (author: CoAuthorDraft): boolean =>
  ![author.name, author.email, author.department, author.institution].some((value) => value.trim());

/** Errors by field name. Co-author errors are keyed "coName-<key>", "coEmail-<key>" and so on. */
export function checkSubmission(draft: SubmissionDraft): Record<string, string> {
  const keywords = splitKeywords(draft.keywords).length;
  const errors: Record<string, string | undefined> = {
    articleType: draft.articleType ? undefined : "Choose the type of paper.",
    title: !draft.title.trim()
      ? "Add the title."
      : draft.title.trim().length < 10
        ? "Make the title at least ten characters."
        : undefined,
    abstract: !draft.abstract.trim()
      ? "Add the abstract."
      : countWords(draft.abstract) > ABSTRACT_WORD_LIMIT
        ? `Shorten the abstract to ${ABSTRACT_WORD_LIMIT} words.`
        : draft.abstract.trim().length < 100
          ? "The abstract needs at least 100 characters."
          : undefined,
    keywords: keywords < 3 || keywords > 6 ? "Give three to six keywords." : undefined,
    name: draft.name.trim() ? undefined : "Add your name.",
    email: emailPattern.test(draft.email.trim()) ? undefined : "Add an email address we can reach you on.",
    phoneNumber: draft.phoneNumber.trim() ? undefined : "Add a telephone number.",
    department: draft.department.trim() ? undefined : "Add your department.",
    institution: draft.institution.trim() ? undefined : "Add your institution.",
    orcid:
      !draft.orcid.trim() || /^(\d{4}-){3}\d{3}[\dX]$/.test(draft.orcid.trim())
        ? undefined
        : "Check the ORCID. It has four groups of four, with hyphens.",
    manuscriptFile: fileError(draft.manuscriptFile, MANUSCRIPT_TYPES, "Choose the manuscript file.", "Use a Word file, .doc or .docx."),
    copyrightForm: fileError(draft.copyrightForm, COPYRIGHT_TYPES, "Choose the signed copyright form.", "Use a Word file, a PDF, or a JPG or PNG picture."),
    agreed: draft.agreed ? undefined : "Tick this to confirm.",
  };

  // People are told apart by email, so each author needs their own
  const taken = new Set([draft.email.trim().toLowerCase()]);
  for (const author of draft.coAuthors) {
    if (isBlank(author)) continue;
    const email = author.email.trim().toLowerCase();
    if (!author.name.trim()) errors[`coName-${author.key}`] = "Add this co-author’s name, or remove them.";
    if (!emailPattern.test(email)) errors[`coEmail-${author.key}`] = "Add this co-author’s email address.";
    else if (taken.has(email)) errors[`coEmail-${author.key}`] = "Another author here has this email. Give each their own.";
    taken.add(email);
    if (!author.department.trim()) errors[`coDepartment-${author.key}`] = "Add their department.";
    if (!author.institution.trim()) errors[`coInstitution-${author.key}`] = "Add their institution.";
  }

  return Object.fromEntries(Object.entries(errors).filter((entry): entry is [string, string] => Boolean(entry[1])));
}

/** The multipart body for POST /submit/manuscript. */
export function toFormData(draft: SubmissionDraft): FormData {
  const body = new FormData();
  body.append("articleType", draft.articleType);
  body.append("title", draft.title.trim());
  body.append("abstract", draft.abstract.trim());
  body.append("keywords", JSON.stringify(splitKeywords(draft.keywords)));
  body.append(
    "submitter",
    JSON.stringify({
      name: draft.name.trim(),
      email: draft.email.trim(),
      phoneNumber: draft.phoneNumber.trim(),
      // The API calls the department "faculty".
      faculty: draft.department.trim(),
      affiliation: draft.institution.trim(),
      orcid: draft.orcid.trim() || undefined,
    }),
  );
  body.append(
    "coAuthors",
    JSON.stringify(
      draft.coAuthors
        .filter((author) => !isBlank(author))
        .map((author) => ({
          name: author.name.trim(),
          email: author.email.trim(),
          faculty: author.department.trim(),
          affiliation: author.institution.trim(),
        })),
    ),
  );
  if (draft.manuscriptFile) body.append("manuscriptFile", draft.manuscriptFile);
  if (draft.copyrightForm) body.append("copyrightForm", draft.copyrightForm);
  return body;
}
