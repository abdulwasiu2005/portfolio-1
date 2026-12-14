'use client';

import { useState } from 'react';
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { oneLight } from 'react-syntax-highlighter/dist/esm/styles/prism';

interface CodeBlockProps {
  code: string;
  language?: string;
  filename?: string;
}

export default function CodeBlock({
  code,
  language = 'tsx',
  filename,
}: CodeBlockProps) {
  const [copied, setCopied] = useState(false);
  const [copyError, setCopyError] = useState(false);

  const handleCopy = async () => {
    setCopied(false);
    setCopyError(false);

    try {
      if (!navigator.clipboard) {
        throw new Error('Clipboard API unavailable');
      }

      await navigator.clipboard.writeText(code);
      setCopied(true);

      setTimeout(() => setCopied(false), 2000);
    } catch (error) {
      console.error('Copy failed:', error);
      setCopyError(true);
    }
  };

  return (
    <div className="my-6 overflow-hidden rounded-xl border border-secondary bg-background shadow-sm">
      <div className="flex items-center justify-between border-b border-secondary bg-secondary/40 px-4 py-2 text-xs text-primary/80">
        <span className="font-mono font-medium">{filename || language}</span>

        <button
          type="button"
          onClick={handleCopy}
          className="rounded px-2.5 py-1 font-medium text-primary transition hover:bg-accent hover:text-background"
        >
          {copied ? 'Copied!' : copyError ? 'Failed to copy' : 'Copy'}
        </button>
      </div>

      <SyntaxHighlighter
        language={language}
        style={oneLight}
        showLineNumbers
        customStyle={{
          margin: 0,
          padding: '1.25rem',
          fontSize: '0.875rem',
          lineHeight: '1.6',
          background: 'transparent',
          overflowX: 'auto',
        }}
        lineNumberStyle={{
          minWidth: '2.25em',
          paddingRight: '1em',
          color: 'rgba(37, 42, 38, 0.45)',
          userSelect: 'none',
        }}
      >
        {code.trim()}
      </SyntaxHighlighter>
    </div>
  );
}