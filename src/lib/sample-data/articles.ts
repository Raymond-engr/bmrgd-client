// The two papers published so far, typed as the API sends them, followed by
// marked placeholders for the papers whose details the editors still owe.
import type { PublicArticle } from "@/lib/paper";
import { augustIssue, juneIssue, volumeOne } from "./issues";

export const redWinePaper: PublicArticle = {
  _id: "haematological-effects-red-wine",
  title: "Haematological adverse effects of Alcoholic Red-wine in Rattus norvegicus",
  abstract:
    "Background: In recent times, alcoholic red-wine consumption seems to be on the increase due to the withdrawal from high concentrated consumable alcohol. Due to the adverse consequences, regulatory bodies had recommended the reduction of alcoholic composition in alcoholic red-wine. The study therefore assessed the Haematological effects of Alcoholic Red-wine in Rattus norvegicus.\n" +
    "Method: Healthy rats were selected, and grouped according to the commonly used alcoholic red-wine. These selected brands were administered orally for twenty-eight days. Blood samples were collected and assayed for common haematological toxicity biomarkers after euthanization using chloroform.\n" +
    "Results: There were significant changes in weight of 40% alcohol and alcoholic red-wine groups 4 and 5. The alcoholic red-wine significantly altered were Mean cell volume, Red cell distribution weight, Platelets (P<0.05). Other haematological indices that were not significantly altered were: White blood cells, Lymphocytes, Monocytes, Granulocytes, Red blood cells, Haemoglobin, Packed cell volume, Mean cell haemoglobin, Mean cell haemoglobin concentration, Radius diameter weight, Platelet concentration transmittance, Mean platelet volume, Platelet diameter weight, Red cell distribution weight, Mean platelet volume. Platelet Large Cell Ratio, Red blood cell volume distribution width-SD, Hematocrit (P>0.05).\n" +
    "Conclusion: These annotated results had shown alterations in some common toxicity biomarkers of haematology. Therefore there is need for caution in the selection and consumption of alcoholic red-wine most especially in individual that may have existing illnesses associated with haematological diseases.",
  keywords: ["Haematology", "Alcohol", "Alcoholic Red-wine", "Toxicities"],
  articleType: "research_article",
  author: { name: "Sylvester Aghahowa" },
  coAuthors: [
    { name: "Michael Aghahowa" },
    { name: "Philip Obarisiagbon" },
    { name: "Idemudia Osagie" },
    { name: "Iyekowa Osaro" },
    { name: "Paul Aikorogie" },
    { name: "Osagie Eremwanarue" },
    { name: "Osifo David" },
  ],
  authorMarks: [1, 2, 1, 3, 4, 5, 5, 6],
  affiliations: [
    "Department of Pharmacology and Toxicology, University of Benin, Benin City, Nigeria",
    "Department of Surgery, Nile University, Abuja, Nigeria",
    "Department of Anatomy, College of Basic Medical Sciences, University of Benin, Nigeria",
    "Department of Chemistry, Faculty of Physical Sciences, University of Benin, Nigeria",
    "Department of Chemical Pathology, University of Benin Teaching Hospital, Nigeria",
    "Department of Surgery, University of Benin Teaching Hospital, Benin City, Nigeria",
  ],
  correspondingAuthor: "S.E. Aghahowa",
  correspondingEmail: "se-aghahowa@uniben.edu",
  correspondingOrcid: "0000-0001-6627-239X",
  publishDate: "2026-08-15T00:00:00.000Z",
  pages: { start: 24, end: 33 },
  pdfFile: "/papers/haematological-adverse-effects-of-alcoholic-red-wine.pdf",
  pdfSize: "432 KB",
  firstPageImage: "/images/paper-first-page-august.jpg",
  runningTitle: "Haematological effects of Alcoholic Red-wine",
  volume: volumeOne,
  issue: augustIssue,
};

export const cancerMarkersPaper: PublicArticle = {
  _id: "cancer-markers-act",
  title: "Dose-Dependent cancer markers induction potential of Artemisinin-Based Combination Therapies in Rattus norvegicus",
  abstract:
    "Background: Due to the paucity of information of cancer markers induction/inhibition of Artemisinin-Based Combination (ACTs) Therapies, the study assessed possible induction/inhibition of prostate, breast, ovarian and liver cancer markers in a dose-dependent fashion in Rattus norvegicus.\n" +
    "Method: All the healthy selected rats were grouped according to drugs in graded doses and cancer markers. The ACTs were computed in quarter (1/4TD), half (1/2TD), therapeutic doses (TD) and administered orally in milligram/kilogram body weight for 28 days. Sera samples extracted after anaesthesia were assayed for possible induction/inhibition of breast (CA15-3), liver (AFP), prostate (PSA), and ovarian (CA-125) markers.\n" +
    "Results: Significant changes were PSA (P* Vs TD) R2=1, P<0.0001, F=202528. C-125 (P* Vs 1/4TD, 1/2TD, TD) R2=0.8893, P=0.0048, F=32.12. C15-3 (P* Vs 1/4TD, 1/2TD, TD), R2=0.8963, P=0.0041, F=34.59. AFP (P* Vs 1/2TD, TD) (P# Vs TD), R2=0.9994, P<0.0001, F=6489. At 1/4TD. There was a higher induction of PSA, C-125, C15-3, AFP due to Artemether/Lumenfantrine. The order of correlation and dose-dependent alteration between cancer markers due to ACTs was PSA>AFP>C15-3>C-125 and TD>1/2TD>1/4TD respectively.\n" +
    "Conclusion: This annotated results showed cancer markers alteration in the safety of ACTs in a dose dependent fashion. Therefore, the study suggest caution in dose-sensitive models to obviate the consequences of cancer marker induction/inhibition in therapy.",
  keywords: ["ACTs", "cancers", "markers", "induction", "inhibition"],
  articleType: "research_article",
  author: { name: "SE Aghahowa" },
  coAuthors: [
    { name: "OF Amegor" },
    { name: "ME Aghahowa" },
    { name: "A Akhigbemen" },
    { name: "EE Daniel" },
    { name: "KC Alex" },
    { name: "CC Chigere" },
    { name: "JP Okoh" },
    { name: "MI Goodluck" },
    { name: "P Obarisiagbon" },
    { name: "EO Ovu" },
    { name: "P Aikorogie" },
    { name: "RI Ozolua" },
  ],
  authorMarks: [1, 2, 3, 1, 1, 1, 1, 2, 2, 1, 4, 5, 1],
  affiliations: [
    "Department of Pharmacology and Toxicology, University of Benin, Nigeria",
    "Department of Medical Laboratory Science, University of Benin, Nigeria",
    "Department of Surgery, Nile University, Abuja, Nigeria",
    "Department of Pharmaceutics and Pharmaceutical Technology, University of Benin, Nigeria",
    "Department of Chemical Pathology, University of Benin Teaching Hospital, Benin City, Nigeria",
  ],
  correspondingAuthor: "S.E. Aghahowa",
  correspondingEmail: "se-aghahowa@uniben.edu",
  correspondingOrcid: "0000-0001-6627-239X",
  byline:
    "Aghahowa SE, Amegor OF, Aghahowa ME, Akhigbemen A, Daniel EE, Alex KC, Chigere CC, Okoh JP, Goodluck MI, Obarisiagbon P, Ovu EO, Aikorogie P, Ozolua RI",
  publishDate: "2026-06-15T00:00:00.000Z",
  pages: { start: 20, end: 31 },
  pdfFile: "/papers/dose-dependent-cancer-markers-act.pdf",
  pdfSize: "301 KB",
  firstPageImage: "/images/paper-first-page-june.jpg",
  runningTitle: "Induction of cancer markers due to ACTs",
  volume: volumeOne,
  issue: juneIssue,
};

function placeholder(
  id: string,
  title: string,
  articleType: string,
  issue: typeof augustIssue,
  typeLabel?: string,
): PublicArticle {
  return {
    _id: id,
    title,
    abstract: "",
    keywords: [],
    articleType,
    typeLabel,
    publishDate: issue.publishDate,
    pdfFile: "",
    volume: volumeOne,
    issue,
    placeholder: true,
  };
}

export const sampleArticles: PublicArticle[] = [
  redWinePaper,
  placeholder("placeholder-review", "[Title of a review paper]", "review_article", augustIssue),
  placeholder("placeholder-short", "[Title of a short communication]", "short_communication", augustIssue),
  placeholder("placeholder-case", "[Title of a case report]", "case_report", augustIssue),
  cancerMarkersPaper,
  placeholder("placeholder-june", "[Titles of the other June papers]", "other", juneIssue, "Other papers"),
];
