import { useEffect, useRef } from 'react';
import { Tense } from '@/data/tenses';
import { FormulaVisualizer } from './FormulaVisualizer';
import { ExampleBlock } from './ExampleBlock';
import { fadeInUp } from '@/animations/gsap/pageTransitions';
import { staggerText } from '@/animations/gsap/textReveal';

interface TenseDetailProps {
  tense: Tense;
}

export const TenseDetail = ({ tense }: TenseDetailProps) => {
  const titleRef = useRef<HTMLHeadingElement>(null);
  const formulaRef = useRef<HTMLDivElement>(null);
  const explanationRef = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    fadeInUp(titleRef.current, 0);
    fadeInUp(formulaRef.current, 0.2);
    fadeInUp(explanationRef.current, 0.4);
  }, [tense]);

  return (
    <div className="space-y-12">
      {/* Title */}
      <div ref={titleRef} className="text-center">
        <h1 className="text-4xl md:text-5xl font-bold text-[var(--text)] mb-4">
          {tense.name}
        </h1>
        <div ref={formulaRef} className="inline-block bg-[var(--card)] border border-[var(--border)] rounded-lg px-6 py-3">
          <p className="text-lg font-mono text-[var(--accent)]">
            {tense.formula}
          </p>
        </div>
      </div>

      {/* Formula Visualizer */}
      <FormulaVisualizer breakdown={tense.breakdown} />

      {/* Explanation */}
      <div ref={explanationRef} className="bg-[var(--card)] border border-[var(--border)] rounded-xl p-8">
        <h2 className="text-2xl font-semibold text-[var(--text)] mb-4">
          Explanation
        </h2>
        <p className="text-lg text-[var(--text)] leading-relaxed">
          {tense.explanation}
        </p>
      </div>

      {/* Examples */}
      <div>
        <h2 className="text-2xl font-semibold text-[var(--text)] mb-6">
          Examples
        </h2>
        <ExampleBlock examples={tense.examples} />
      </div>

      {/* Usage Notes */}
      <div>
        <h2 className="text-2xl font-semibold text-[var(--text)] mb-6">
          Usage Notes
        </h2>
        <div className="grid gap-4">
          {tense.usageNotes.map((note, index) => (
            <div
              key={index}
              className="bg-[var(--card)] border border-[var(--border)] rounded-lg p-5 flex items-start gap-3"
            >
              <svg className="w-5 h-5 text-[var(--accent)] flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
              </svg>
              <p className="text-[var(--text)]">{note}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
