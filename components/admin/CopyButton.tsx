"use client";

import { useState } from "react";

export default function CopyButton({ text }: { text: string }) {
  const [done, setDone] = useState(false);
  return (
    <button
      type="button"
      className="adm-row-btn"
      onClick={async () => {
        await navigator.clipboard.writeText(new URL(text, window.location.origin).href);
        setDone(true);
        setTimeout(() => setDone(false), 1500);
      }}
    >
      {done ? "Copied" : "Copy link"}
    </button>
  );
}
