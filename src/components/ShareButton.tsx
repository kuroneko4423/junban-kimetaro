"use client";

import { useState } from "react";

interface ShareButtonProps {
  text: string;
  label?: string;
}

export function ShareButton({ text, label = "結果をコピー" }: ShareButtonProps) {
  const [copied, setCopied] = useState(false);

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  }

  return (
    <button
      type="button"
      onClick={handleCopy}
      className="rounded-md border border-gray-300 bg-white px-4 py-2 text-sm font-medium text-gray-700 shadow-sm hover:bg-gray-50"
    >
      {copied ? "コピーしました!" : label}
    </button>
  );
}
