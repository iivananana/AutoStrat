import React from 'react';
import { RotateCcw } from 'lucide-react';

interface ExecutiveBriefingBarProps {
  observations: [string, string];
  onResetBaseline: () => void;
}

export const ExecutiveBriefingBar: React.FC<ExecutiveBriefingBarProps> = ({
  observations,
  onResetBaseline,
}) => {
  return (
    <footer
      aria-label="Executive Analytical Briefing"
      className="bg-[#121215] border border-[#27272D] rounded-sm px-4 py-3 flex flex-col lg:flex-row lg:items-center justify-between gap-3"
    >
      <div className="flex-1 grid grid-cols-1 md:grid-cols-2 gap-3 text-xs text-[#F4F4F5]">
        <div className="flex items-start gap-2">
          <span className="font-mono text-[11px] font-semibold text-[#E5A93C] shrink-0 pt-0.5">
            01
          </span>
          <p className="leading-relaxed font-mono text-[11.5px] tabular-nums text-[#A1A1AA]">
            {observations[0]}
          </p>
        </div>
        <div className="flex items-start gap-2">
          <span className="font-mono text-[11px] font-semibold text-[#E5A93C] shrink-0 pt-0.5">
            02
          </span>
          <p className="leading-relaxed font-mono text-[11.5px] tabular-nums text-[#A1A1AA]">
            {observations[1]}
          </p>
        </div>
      </div>

      <button
        type="button"
        onClick={onResetBaseline}
        className="inline-flex items-center justify-center gap-1.5 px-3 py-1.5 text-xs font-medium text-[#F4F4F5] bg-[#1B1B20] border border-[#27272D] rounded-sm hover:border-[#E5A93C] hover:text-[#E5A93C] transition-colors whitespace-nowrap shrink-0"
      >
        <RotateCcw className="w-3.5 h-3.5" strokeWidth={1.5} />
        <span>Reset to Model Baseline</span>
      </button>
    </footer>
  );
};
