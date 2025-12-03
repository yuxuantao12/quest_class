import React, { useState } from 'react';
import { Copy, Check, Terminal, FileText } from 'lucide-react';

interface PromptDisplayProps {
  content: string;
  isStreaming: boolean;
}

const PromptDisplay: React.FC<PromptDisplayProps> = ({ content, isStreaming }) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    if (!content) return;
    try {
      await navigator.clipboard.writeText(content);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy text: ', err);
    }
  };

  if (!content && !isStreaming) {
    return (
      <div className="h-full flex flex-col items-center justify-center text-slate-500 p-8 border border-dashed border-slate-700 rounded-xl bg-slate-900/50">
        <Terminal className="w-16 h-16 mb-4 opacity-50" />
        <h3 className="text-lg font-semibold mb-2">Ready to Engineer</h3>
        <p className="text-center max-w-sm text-sm">
          Describe your task on the left to generate a high-fidelity system prompt optimized for coding.
        </p>
      </div>
    );
  }

  return (
    <div className="h-full flex flex-col bg-slate-900 rounded-xl border border-slate-800 shadow-xl overflow-hidden">
      <div className="flex items-center justify-between px-4 py-3 bg-slate-950 border-b border-slate-800">
        <div className="flex items-center gap-2 text-slate-300">
          <FileText className="w-4 h-4 text-primary-400" />
          <span className="text-sm font-medium">Generated System Prompt</span>
        </div>
        <button
          onClick={handleCopy}
          disabled={!content}
          className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-300 hover:text-white bg-slate-800 hover:bg-slate-700 rounded-md transition-colors border border-slate-700 disabled:opacity-50"
        >
          {copied ? (
            <>
              <Check className="w-3.5 h-3.5 text-green-400" />
              Copied!
            </>
          ) : (
            <>
              <Copy className="w-3.5 h-3.5" />
              Copy
            </>
          )}
        </button>
      </div>
      
      <div className="flex-1 relative overflow-hidden group">
        <div className="absolute inset-0 overflow-y-auto custom-scrollbar p-6">
          <div className="prose prose-invert prose-sm max-w-none whitespace-pre-wrap font-mono text-slate-300 leading-relaxed">
            {content}
            {isStreaming && (
              <span className="inline-block w-2 h-4 ml-1 align-middle bg-primary-400 animate-pulse" />
            )}
          </div>
        </div>
      </div>
      
      {content && (
        <div className="px-4 py-2 bg-slate-950 border-t border-slate-800 text-xs text-slate-500 flex justify-between">
            <span>{content.length} chars</span>
            <span>Gemini 2.5 Powered</span>
        </div>
      )}
    </div>
  );
};

export default PromptDisplay;
