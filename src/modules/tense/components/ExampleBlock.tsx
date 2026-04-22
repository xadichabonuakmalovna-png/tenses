import { useScrollReveal } from '@/animations/gsap/scrollReveal';

interface ExampleBlockProps {
  examples: string[];
}

export const ExampleBlock = ({ examples }: ExampleBlockProps) => {
  const ref = useScrollReveal();

  return (
    <div ref={ref} className="space-y-3">
      {examples.map((example, index) => (
        <div
          key={index}
          className="bg-[var(--card)] border border-[var(--border)] rounded-lg p-4 hover:border-[var(--accent)] transition-colors"
        >
          <div className="flex items-start gap-3">
            <span className="flex-shrink-0 w-6 h-6 rounded-full bg-[var(--accent)] text-white text-xs flex items-center justify-center font-semibold">
              {index + 1}
            </span>
            <p className="text-[var(--text)] leading-relaxed">{example}</p>
          </div>
        </div>
      ))}
    </div>
  );
};
