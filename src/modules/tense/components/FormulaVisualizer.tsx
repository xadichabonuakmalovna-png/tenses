import { useEffect, useRef } from 'react';
import { TenseBreakdown } from '@/data/tenses';
import { animateFormula } from '@/animations/gsap/staggerFormula';

interface FormulaVisualizerProps {
  breakdown: TenseBreakdown;
}

export const FormulaVisualizer = ({ breakdown }: FormulaVisualizerProps) => {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    animateFormula(containerRef.current);
  }, [breakdown]);

  return (
    <div ref={containerRef} className="flex flex-wrap gap-4 justify-center my-8">
      <div className="formula-part bg-[var(--card)] border-2 border-[var(--accent)] rounded-lg px-6 py-4 min-w-[140px]">
        <div className="text-xs text-[var(--accent)] font-semibold mb-1 uppercase tracking-wide">
          Subject
        </div>
        <div className="text-base font-medium text-[var(--text)]">
          {breakdown.subject}
        </div>
      </div>

      {breakdown.auxiliary !== '—' && (
        <div className="formula-part bg-[var(--card)] border-2 border-[var(--accent)] rounded-lg px-6 py-4 min-w-[140px]">
          <div className="text-xs text-[var(--accent)] font-semibold mb-1 uppercase tracking-wide">
            Auxiliary
          </div>
          <div className="text-base font-medium text-[var(--text)]">
            {breakdown.auxiliary}
          </div>
        </div>
      )}

      <div className="formula-part bg-[var(--card)] border-2 border-[var(--accent)] rounded-lg px-6 py-4 min-w-[140px]">
        <div className="text-xs text-[var(--accent)] font-semibold mb-1 uppercase tracking-wide">
          Verb
        </div>
        <div className="text-base font-medium text-[var(--text)]">
          {breakdown.verb}
        </div>
      </div>
    </div>
  );
};
