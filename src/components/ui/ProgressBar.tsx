import { motion } from 'framer-motion';

interface ProgressBarProps {
  progress: number;
  label?: string;
  showPercentage?: boolean;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

export function ProgressBar({
  progress,
  label,
  showPercentage = true,
  size = 'md',
  className = '',
}: ProgressBarProps) {
  const heights = { sm: 'h-1.5', md: 'h-3', lg: 'h-4' };

  return (
    <div className={className}>
      {(label || showPercentage) && (
        <div className="flex justify-between items-center mb-2">
          {label && <span className="text-sm text-brand-muted">{label}</span>}
          {showPercentage && (
            <span className="text-sm font-semibold text-brand-accent">
              {progress}%
            </span>
          )}
        </div>
      )}
      <div
        className={`${heights[size]} bg-brand-card rounded-full overflow-hidden`}
      >
        <motion.div
          className="h-full progress-bar-fill rounded-full"
          initial={{ width: 0 }}
          animate={{ width: `${progress}%` }}
          transition={{ duration: 0.8, ease: [0.4, 0, 0.2, 1] }}
        />
      </div>
    </div>
  );
}
