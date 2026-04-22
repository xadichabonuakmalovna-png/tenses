import { useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { Container } from '@/components/ui/Container';
import { TenseCard } from '@/modules/tense/components/TenseCard';
import { tenses } from '@/data/tenses';
import { fadeInUp } from '@/animations/gsap/pageTransitions';

export const Home = () => {
  const navigate = useNavigate();
  const headerRef = useRef<HTMLDivElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    fadeInUp(headerRef.current, 0);
    fadeInUp(gridRef.current, 0.2);
  }, []);

  return (
    <Container className="py-16">
      {/* Header */}
      <div ref={headerRef} className="text-center mb-16">
        <h1 className="text-5xl md:text-6xl font-bold text-[var(--text)] mb-4">
          Master English Tenses
        </h1>
        <p className="text-xl text-[var(--text)] opacity-70 max-w-2xl mx-auto">
          Learn all 12 English tenses with clear explanations, visual formulas, and practical examples
        </p>
      </div>

      {/* Tense Grid */}
      <div ref={gridRef}>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {tenses.map((tense) => (
            <TenseCard
              key={tense.id}
              tense={tense}
              onClick={() => navigate(`/tense/${tense.id}`)}
            />
          ))}
        </div>
      </div>

      {/* Footer */}
      <div className="text-center mt-16 text-sm text-[var(--text)] opacity-50">
        <p>Click any tense to explore in detail</p>
      </div>
    </Container>
  );
};
