import localFont from "next/font/local";

// Each family ships as two subsets. The "ext" files carry the extra Latin
// letters and the naira sign, and are fetched only when a page needs them.
// adjustFontFallback is off on the Latin files so that the generated Arial
// fallback does not catch those characters before the "ext" file can.
export const archivo = localFont({
  src: "../fonts/archivo-latin-standard-normal.woff2",
  variable: "--font-archivo",
  weight: "100 900",
  declarations: [{ prop: "font-stretch", value: "62% 125%" }],
  adjustFontFallback: false,
  display: "swap",
});

export const archivoExt = localFont({
  src: "../fonts/archivo-latin-ext-standard-normal.woff2",
  variable: "--font-archivo-ext",
  weight: "100 900",
  declarations: [
    { prop: "font-stretch", value: "62% 125%" },
    { prop: "unicode-range", value: "U+0100-02FF, U+20A0-20CF" },
  ],
  adjustFontFallback: false,
  preload: false,
  display: "swap",
});

export const stix = localFont({
  src: [
    { path: "../fonts/stix-two-text-latin-wght-normal.woff2", style: "normal" },
    { path: "../fonts/stix-two-text-latin-wght-italic.woff2", style: "italic" },
  ],
  variable: "--font-stix",
  weight: "100 900",
  adjustFontFallback: false,
  display: "swap",
});

export const stixExt = localFont({
  src: [
    { path: "../fonts/stix-two-text-latin-ext-wght-normal.woff2", style: "normal" },
    { path: "../fonts/stix-two-text-latin-ext-wght-italic.woff2", style: "italic" },
  ],
  variable: "--font-stix-ext",
  weight: "100 900",
  declarations: [{ prop: "unicode-range", value: "U+0100-02FF, U+20A0-20CF" }],
  adjustFontFallback: false,
  preload: false,
  display: "swap",
});
