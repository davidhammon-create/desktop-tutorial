"use client";

import { useEffect, useState } from "react";
import { loadProgress, toggleProgress } from "@/lib/progress";

export function MarkDone({ slug }: { slug: string }) {
  const [on, setOn] = useState(false);

  useEffect(() => {
    setOn(Boolean(loadProgress()[slug]));
  }, [slug]);

  return (
    <button
      className={`mark-done${on ? " on" : ""}`}
      onClick={() => setOn(Boolean(toggleProgress(slug)[slug]))}
    >
      {on ? "Gelesen" : "Als gelesen markieren"}
    </button>
  );
}
