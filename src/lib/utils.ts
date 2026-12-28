import { clsx, type ClassValue } from "clsx";
import { extendTailwindMerge } from "tailwind-merge";

// By default a later text-size class drops an earlier leading-* class. Tailwind v4
// keeps both, and titles here rely on their own line height.
const twMerge = extendTailwindMerge({ override: { conflictingClassGroups: { "font-size": [] } } });

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
