export const NAV_LINKS = [
  { href: "/current-issue", label: "Current issue" },
  { href: "/archives", label: "Archive" },
  { href: "/editorial-board", label: "Editorial board" },
  { href: "/for-authors", label: "For authors" },
] as const;

export const SECONDARY_LINKS = [
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
] as const;

export type NavHref = (typeof NAV_LINKS)[number]["href"];
