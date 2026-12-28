import Link from "next/link";
import { JOURNAL_EMAIL, LICENCE, OFFICE_ADDRESS, PHONES, PUBLISHER } from "@/lib/journal";

const footerLink = "text-white underline decoration-1 underline-offset-[0.2em] hover:text-cream";
const listLink = `${footerLink} inline-flex min-h-9 items-center py-1 leading-tight`;
const heading = "mb-2.5 font-sans text-base font-bold";

const JOURNAL_LINKS = [
  ["/current-issue", "Current issue"],
  ["/archives", "Archive"],
  ["/editorial-board", "Editorial board"],
  ["/about", "About the journal"],
  ["/contact", "Contact"],
];

const AUTHOR_LINKS = [
  ["/for-authors", "Author guidelines"],
  ["/submit", "Submit a manuscript"],
  ["/for-authors", "Copyright Transfer Form"],
  ["/policies", "Policies and privacy"],
  ["/author/login", "Author sign in"],
];

function LinkList({ title, links }: { title: string; links: string[][] }) {
  return (
    <div>
      <h2 className={heading}>{title}</h2>
      <ul>
        {links.map(([href, label]) => (
          <li key={label}>
            <Link href={href} className={listLink}>
              {label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function SiteFooter() {
  return (
    <footer className="on-teal bg-teal-deep font-serif text-[19px] leading-[1.55] text-white">
      <div className="wrap grid grid-cols-2 gap-x-5 gap-y-[30px] pt-11 pb-9 tab:grid-cols-[minmax(0,5fr)_minmax(0,3fr)_minmax(0,4fr)] tab:gap-12 tab:pt-[60px]">
        <div className="max-tab:col-span-2">
          <h2 className={heading}>Write to the editors</h2>
          <p>
            <a href={`mailto:${JOURNAL_EMAIL}`} className={`${footerLink} inline-flex min-h-9 items-center text-[min(5vw,22px)] wrap-anywhere`}>
              {JOURNAL_EMAIL}
            </a>
          </p>
          <ul className="mt-1.5">
            {PHONES.map((phone) => (
              <li key={phone.href}>
                <a href={phone.href} className={listLink}>
                  {phone.label}
                </a>
              </li>
            ))}
          </ul>
          <p className="mt-3 max-w-[26em]">{OFFICE_ADDRESS}</p>
        </div>
        <LinkList title="The journal" links={JOURNAL_LINKS} />
        <LinkList title="For authors" links={AUTHOR_LINKS} />
      </div>
      <div className="wrap pb-10 text-[17px]">
        <p className="border-t border-[#5c7d87] pt-[18px]">
          Published by the {PUBLISHER}. Articles are open access under{" "}
          <a href={LICENCE.url} className={footerLink}>
            {LICENCE.name}
          </a>
          .
        </p>
      </div>
    </footer>
  );
}
