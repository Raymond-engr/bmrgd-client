import members from "./board-members.json";

export interface BoardMember {
  name: string;
  department: string;
  institution: string;
}

export interface BoardField {
  field: string;
  people: BoardMember[];
}

export const BOARD_FIELDS: BoardField[] = members;

export const LISTED_MEMBERS = BOARD_FIELDS.reduce((total, group) => total + group.people.length, 0);

/** The figure the editors give: the listed members and the two editors. */
export const BOARD_SIZE = LISTED_MEMBERS + 2;

export const HOME_UNIVERSITY = "University of Benin";

export interface Editor {
  name: string;
  role: string;
  discipline: string;
  photo: string;
  email?: string;
}

const photo = (file: string) => `/images/people/${file}.jpg`;

export const EDITORS: Editor[] = [
  { name: "Professor S.E. Aghahowa", role: "Editor-in-Chief", discipline: "Pharmacology and Toxicology", photo: photo("aghahowa"), email: "se-aghahowa@uniben.edu" },
  { name: "Efeota B. Odozi, PhD", role: "Editorial Secretary", discipline: "Medical Laboratory Science", photo: photo("odozi") },
];

export const ADVISERS: Editor[] = [
  { name: "Professor N.K.D. Halim", role: "Editorial Adviser", discipline: "Haematology", photo: photo("halim") },
  { name: "Professor Cyril O. Usifoh", role: "Editorial Adviser", discipline: "Pharmaceutical Chemistry", photo: photo("usifoh") },
  { name: "Professor R.I. Ozolua", role: "Editorial Adviser", discipline: "Pharmacology and Toxicology", photo: photo("ozolua") },
  { name: "Professor D.O. Osifo", role: "Editorial Adviser", discipline: "Surgery", photo: photo("osifo") },
];

export const BOARD_PREVIEW: Editor[] = [...EDITORS, ...ADVISERS];

export const STAFF = [
  "Frank Amegor", "Sylvia Uche", "Victor Agunu", "Aminu Braimah", "Alexander Obalendo", "Felix Ighodaro",
];
