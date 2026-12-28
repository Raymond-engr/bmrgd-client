import { abstractSections } from "@/lib/paper";
import { PaperText } from "./PaperText";

export function AbstractText({ abstract, keywords }: { abstract: string; keywords?: string[] }) {
  return (
    <>
      {abstractSections(abstract).map((section, i) => (
        <p key={i} className="mt-4 max-w-[66ch] first:mt-0">
          {section.heading && (
            <b className="mb-0.5 block font-sans text-[0.84em] font-bold">{section.heading}</b>
          )}
          <PaperText>{section.text}</PaperText>
        </p>
      ))}
      {keywords && keywords.length > 0 && (
        <p className="mt-[26px] max-w-[66ch]">
          <b className="mb-0.5 block font-sans text-[0.84em] font-bold">Keywords</b>
          {keywords.join(", ")}
        </p>
      )}
    </>
  );
}
