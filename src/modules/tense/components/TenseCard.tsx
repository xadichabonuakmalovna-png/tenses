import { motion } from 'framer-motion';
import { Card } from '@/components/ui/Card';
import { Tense } from '@/data/tenses';

interface TenseCardProps {
  tense: Tense;
  onClick: () => void;
}

export const TenseCard = ({ tense, onClick }: TenseCardProps) => {
  return (
    <motion.div
      whileHover={{ y: -4, scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      transition={{ duration: 0.2 }}
    >
      <Card 
        onClick={onClick}
        className="cursor-pointer hover:border-[var(--accent)] hover:shadow-lg"
      >
        <h3 className="text-xl font-semibold mb-3 text-[var(--text)]">
          {tense.name}
        </h3>
        <p className="text-sm font-mono text-[var(--accent)] bg-[var(--bg)] px-3 py-2 rounded-lg">
          {tense.formula}
        </p>
      </Card>
    </motion.div>
  );
};
