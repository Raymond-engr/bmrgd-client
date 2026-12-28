"use client";

import { useState } from "react";

/** A button label that changes once the text is on the clipboard. */
export function useCopy(idle: string, done: string, failed: string) {
  const [label, setLabel] = useState(idle);

  const copy = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setLabel(done);
    } catch {
      setLabel(failed);
    }
  };

  return { label, copy, reset: () => setLabel(idle) };
}
