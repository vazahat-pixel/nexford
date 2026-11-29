import React, { useState } from 'react';
import { Check, Copy } from 'lucide-react';
import { copyText, cn } from '@/lib/utils';

export function CodeBlock({ title, lang = 'javascript', content, className }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    if (!content) return;
    const ok = await copyText(content);
    if (ok) {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div className={cn('rounded-xl overflow-hidden border border-line bg-[#0E0E12] shadow-md', className)}>
      <div className="flex items-center justify-between px-4 py-2.5 bg-[#17171C] border-b border-[#26262D] text-xs font-mono text-[#9A9CA6]">
        <span className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-accent" />
          <span className="text-[#F2EFEA] font-medium">{title || lang}</span>
        </span>
        <button
          onClick={handleCopy}
          className="btn-tactile flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-[#26262D] hover:bg-[#34343D] text-[#F2EFEA] transition-colors"
          title="Copy code"
          type="button"
        >
          {copied ? (
            <>
              <Check className="w-3.5 h-3.5 text-emerald-400" />
              <span className="text-emerald-400 text-[11px] font-medium">Copied</span>
            </>
          ) : (
            <>
              <Copy className="w-3.5 h-3.5" />
              <span className="text-[11px]">Copy</span>
            </>
          )}
        </button>
      </div>
      <div className="p-4 overflow-x-auto text-xs sm:text-sm font-mono leading-relaxed text-[#D4D4D8] bg-[#0A0A0C]">
        <pre>
          <code>{content}</code>
        </pre>
      </div>
    </div>
  );
}
