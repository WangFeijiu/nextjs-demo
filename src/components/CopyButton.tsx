'use client';

import { useState, useCallback } from 'react';

export default function CopyButton({ text }: { text: string }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = useCallback(() => {
    navigator.clipboard.writeText(text).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  }, [text]);

  return (
    <button
      onClick={handleCopy}
      className="px-2.5 py-1 text-xs rounded-md bg-gray-700/80 hover:bg-gray-600 text-gray-300 hover:text-white transition-colors cursor-pointer"
    >
      {copied ? '✓ 已复制' : '复制'}
    </button>
  );
}
