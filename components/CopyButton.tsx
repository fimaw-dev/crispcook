"use client";

import { useState } from "react";

export function CopyButton({ text }: { text: string }) {
  const [copied, setCopied] = useState(false);

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // ignore
    }
  }

  return (
    <button 
      onClick={handleCopy}
      className="no-print ml-2 inline-flex items-center gap-1 text-xs font-semibold text-brand-600 hover:text-brand-800 transition"
      title="Copy to clipboard"
    >
      {copied ? "✅ Copied" : "📋 Copy"}
    </button>
  );
}
