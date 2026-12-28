"use client";

import { useState } from "react";
import { textButton } from "@/components/public/styles";

export function CopyAddress({ address }: { address: string }) {
  const [label, setLabel] = useState("Copy the address");

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(address);
      setLabel("Address copied");
    } catch {
      setLabel("Copying did not work. Select the address above.");
    }
  };

  return (
    <button type="button" onClick={copy} className={textButton}>
      <span aria-live="polite">{label}</span>
    </button>
  );
}
