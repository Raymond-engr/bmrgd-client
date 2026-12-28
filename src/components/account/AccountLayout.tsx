import Image from "next/image";
import figure from "../../../public/images/journal-figure.webp";

/** The form on the left, a short explanation on a tinted panel to the right. */
export function AccountLayout({
  asideTitle,
  asideItems,
  children,
}: {
  asideTitle: string;
  asideItems: React.ReactNode[];
  children: React.ReactNode;
}) {
  return (
    <div className="desk:bg-[linear-gradient(to_right,transparent_50%,var(--color-tint)_50%)]">
      <div className="wrap grid desk:min-h-[640px] desk:grid-cols-2">
        <div className="max-w-[560px] pt-12 pb-[52px] desk:py-16 desk:pr-[72px]">{children}</div>
        <div className="-mx-5 flex flex-col justify-between bg-tint px-5 pt-9 tab:-mx-10 tab:px-10 tab:pt-10 desk:mx-0 desk:pt-[68px] desk:pr-5 desk:pl-[60px]">
          <div>
            <h2 className="mb-[18px] font-sans text-[26px] font-extrabold leading-[1.12] tracking-[-0.015em]">
              {asideTitle}
            </h2>
            <ul>
              {asideItems.map((item, i) => (
                <li key={i} className="border-t border-tint-rule py-3.5 text-[21px] leading-[1.4]">
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <Image src={figure} alt="" sizes="190px" className="mt-[18px] h-auto w-[130px] self-end tab:mt-10 tab:w-[190px]" />
        </div>
      </div>
    </div>
  );
}

export const accountHeading =
  "font-sans text-[clamp(36px,4vw,50px)] font-[850] leading-[1.02] tracking-[-0.03em] text-balance";

export const accountIntro = "mt-3.5 max-w-[27em] text-xl";

export const wideButton = "min-h-[54px] w-full text-lg";
