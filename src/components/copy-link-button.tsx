"use client";

import { useState } from "react";

export function CopyLinkButton({
  value,
  label = "Copy link",
}: {
  value?: string;
  label?: string;
}) {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    const text = value ?? window.location.href;
    void navigator.clipboard?.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 1600);
  };

  return (
    <button
      type="button"
      onClick={handleCopy}
      className="pn-btn-secondary px-2.5 py-1 font-mono text-[11px] font-medium"
    >
      <span>{copied ? "Copied ✓" : label}</span>
    </button>
  );
}
