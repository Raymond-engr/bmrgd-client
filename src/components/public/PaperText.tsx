import { Fragment } from "react";

// Titles and abstracts arrive as plain text. These terms keep the setting the
// printed journal gives them.
const TERMS = /(Rattus norvegicus|Red-wine|P[<>]0\.05)/g;

export function PaperText({ children }: { children: string }) {
  return children.split(TERMS).map((part, i) => {
    if (i % 2 === 0) return <Fragment key={i}>{part}</Fragment>;
    if (part === "Red-wine") {
      return (
        <span key={i} className="whitespace-nowrap">
          {part}
        </span>
      );
    }
    return <i key={i}>{part}</i>;
  });
}
