import { motion } from 'framer-motion';
import { Lock, Check, Play } from 'lucide-react';

interface LessonStatusBadgeProps {
  status: 'locked' | 'available' | 'completed';
  labels: {
    locked: string;
    available: string;
    completed: string;
  };
}

export function LessonStatusBadge({ status, labels }: LessonStatusBadgeProps) {
  if (status === 'completed') {
    return (
      <motion.div
        className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-brand-success/15 text-brand-success text-xs font-semibold"
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ type: 'spring', stiffness: 500, damping: 15 }}
      >
        <Check size={12} strokeWidth={3} />
        {labels.completed}
      </motion.div>
    );
  }

  if (status === 'locked') {
    return (
      <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-brand-card text-brand-muted text-xs font-medium">
        <Lock size={12} />
        {labels.locked}
      </div>
    );
  }

  return (
    <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-brand-accent/15 text-brand-accent text-xs font-semibold">
      <Play size={12} fill="currentColor" />
      {labels.available}
    </div>
  );
}
