import { useParams, useNavigate } from 'react-router-dom';
import { Container } from '@/components/ui/Container';
import { Button } from '@/components/ui/Button';
import { TenseDetail } from '@/modules/tense/components/TenseDetail';
import { tenses } from '@/data/tenses';

export const TensePage = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  const tense = tenses.find((t) => t.id === id);

  if (!tense) {
    return (
      <Container className="py-16 text-center">
        <h1 className="text-3xl font-bold text-[var(--text)] mb-4">
          Tense not found
        </h1>
        <Button onClick={() => navigate('/')}>
          Back to Home
        </Button>
      </Container>
    );
  }

  return (
    <Container className="py-16">
      {/* Back Button */}
      <div className="mb-8">
        <Button 
          variant="secondary" 
          onClick={() => navigate('/')}
        >
          ← Back to All Tenses
        </Button>
      </div>

      {/* Tense Detail */}
      <TenseDetail tense={tense} />

      {/* Navigation */}
      <div className="mt-16 flex justify-between items-center">
        {getPreviousTense(tense.id) ? (
          <Button
            variant="secondary"
            onClick={() => navigate(`/tense/${getPreviousTense(tense.id)}`)}
          >
            ← Previous
          </Button>
        ) : (
          <div />
        )}

        {getNextTense(tense.id) ? (
          <Button
            onClick={() => navigate(`/tense/${getNextTense(tense.id)}`)}
          >
            Next →
          </Button>
        ) : (
          <div />
        )}
      </div>
    </Container>
  );
};

const getPreviousTense = (currentId: string): string | null => {
  const currentIndex = tenses.findIndex((t) => t.id === currentId);
  return currentIndex > 0 ? tenses[currentIndex - 1].id : null;
};

const getNextTense = (currentId: string): string | null => {
  const currentIndex = tenses.findIndex((t) => t.id === currentId);
  return currentIndex < tenses.length - 1 ? tenses[currentIndex + 1].id : null;
};
