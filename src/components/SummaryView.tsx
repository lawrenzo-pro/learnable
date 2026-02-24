import Markdown from "react-markdown";
import rehypeRaw from "rehype-raw";
import { useEffect } from "react";

interface SummaryViewProps {
  summary: string;
  onComplete: () => void;
  onProgress: (progress: number) => void;
}

export function SummaryView({ summary, onComplete, onProgress }: SummaryViewProps) {
  
  useEffect(() => {
    onProgress(50);
  }, [onProgress]);

  return (
    <div className="flex flex-col h-full max-w-3xl mx-auto w-full pb-32">
      <div className="flex-1 px-4 py-8">
        <div className="flex items-center gap-4 mb-8">
          <div className="bg-[#ce82ff] p-3 rounded-2xl shadow-[0_4px_0_#a568cc]">
            <span className="text-3xl">📖</span>
          </div>
          <h2 className="text-3xl font-bold text-slate-800">Story Time</h2>
        </div>
        
        <div className="prose prose-slate prose-lg sm:prose-xl max-w-none prose-headings:text-slate-800 prose-p:text-slate-700 prose-li:text-slate-700 prose-strong:text-slate-900 prose-strong:font-bold">
          <Markdown rehypePlugins={[rehypeRaw]}>{summary}</Markdown>
        </div>
      </div>

      {/* Fixed Bottom Bar */}
      <div className="fixed bottom-0 left-0 right-0 border-t-2 bg-white border-slate-200 z-50">
        <div className="max-w-5xl mx-auto px-4 py-6 flex justify-end">
          <button
            onClick={() => {
              onProgress(100);
              onComplete();
            }}
            className="w-full sm:w-auto min-w-[200px] py-4 bg-[#1cb0f6] text-white rounded-2xl font-bold text-xl uppercase tracking-wider border-b-4 border-[#1899d6] active:border-b-0 active:translate-y-1 transition-all"
          >
            Continue
          </button>
        </div>
      </div>
    </div>
  );
}
