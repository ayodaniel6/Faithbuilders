"use client";

import { useState } from "react";

export function CopyLink({ url }: { url: string }) {
  const [label, setLabel] = useState("Copy link");
  return (
    <button
      type="button"
      aria-live="polite"
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(url);
          setLabel("Copied");
        } catch {
          setLabel("Could not copy");
        }
        setTimeout(() => setLabel("Copy link"), 2000);
      }}
    >
      {label}
    </button>
  );
}
