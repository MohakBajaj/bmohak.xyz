"use client";

import { useState } from "react";

import { cn } from "@/lib/utils";

export const CopyButton = ({
  className,
  label = "Copy",
  subject,
  value,
}: {
  className?: string;
  label?: string;
  /** What gets copied, for screen readers, when many buttons say "Copy". */
  subject?: string;
  value: string;
}) => {
  const [status, setStatus] = useState<"Copied" | "Copy failed" | null>(null);

  const onCopy = async () => {
    try {
      await navigator.clipboard.writeText(value);
      setStatus("Copied");
    } catch {
      setStatus("Copy failed");
    }
    window.setTimeout(() => setStatus(null), 1200);
  };

  return (
    <>
      <button
        className={cn(
          "text-muted-foreground hover:text-foreground min-h-8 text-xs transition-[color,scale] active:scale-[0.96]",
          className
        )}
        onClick={onCopy}
        type="button"
      >
        {status ?? label}
        {subject ? <span className="sr-only"> {subject}</span> : null}
      </button>
      <output className="sr-only">{status}</output>
    </>
  );
};
