"use client";

import { useEffect, useState } from "react";

/** "On this page" links, with the section being read marked. */
export function SectionNav({
  sections,
  children,
}: {
  sections: { id: string; label: string }[];
  /** Extra controls under the links. */
  children?: React.ReactNode;
}) {
  const [here, setHere] = useState<string | null>(null);

  useEffect(() => {
    const update = () => {
      let current: string | null = null;
      for (const { id } of sections) {
        const section = document.getElementById(id);
        if (section && section.getBoundingClientRect().top < 190) current = id;
      }
      setHere(current);
    };
    update();
    document.addEventListener("scroll", update, { passive: true });
    return () => document.removeEventListener("scroll", update);
  }, [sections]);

  return (
    <nav
      aria-label="On this page"
      className="mb-9 border-b border-rule pb-3 font-sans text-base desk:sticky desk:top-24 desk:mb-0 desk:self-start desk:border-0 desk:pb-0"
    >
      <ul className="flex flex-wrap gap-x-[22px] desk:block">
        {sections.map((section) => (
          <li key={section.id}>
            <a
              href={`#${section.id}`}
              aria-current={here === section.id ? "location" : undefined}
              className="flex min-h-10 items-center leading-tight text-soft no-underline hover:text-red hover:underline aria-[current=location]:font-bold aria-[current=location]:text-ink"
            >
              {section.label}
            </a>
          </li>
        ))}
      </ul>
      {children}
    </nav>
  );
}
