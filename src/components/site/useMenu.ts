"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";

/** Open state for the small-screen menu. Closes on Escape and on navigation. */
export function useMenu() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const [lastPath, setLastPath] = useState(pathname);

  if (pathname !== lastPath) {
    setLastPath(pathname);
    setOpen(false);
  }

  useEffect(() => {
    if (!open) return;
    const close = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", close);
    return () => document.removeEventListener("keydown", close);
  }, [open]);

  return { open, toggle: () => setOpen((value) => !value), close: () => setOpen(false) };
}
