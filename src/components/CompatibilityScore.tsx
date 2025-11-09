import { motion } from 'motion/react';
import { Heart, Sparkles } from 'lucide-react';

interface CompatibilityScoreProps {
  score: number;
  matchedTraits?: string[];
  className?: string;
}

export function CompatibilityScore({ score, matchedTraits = [], className = '' }: CompatibilityScoreProps) {
  const getScoreColor = (score: number) => {
    if (score >= 80) return 'from-green-400 to-emerald-500';
    if (score >= 60) return 'from-pink-400 to-rose-500';
    if (score >= 40) return 'from-purple-400 to-pink-500';
    return 'from-blue-400 to-purple-500';
  };

  const getScoreLabel = (score: number) => {
    if (score >= 80) return 'Excellent Match';
    if (score >= 60) return 'Great Match';
    if (score >= 40) return 'Good Match';
    return 'Potential Match';
  };

  return (
    <div className={`${className}`}>
      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ type: 'spring', delay: 0.2 }}
        className="inline-flex items-center gap-2 px-4 py-2 bg-black/40 backdrop-blur-md rounded-full border border-white/20"
      >
        <div className="relative w-10 h-10">
          {/* Circular progress */}
          <svg className="w-10 h-10 transform -rotate-90">
            <circle
              cx="20"
              cy="20"
              r="16"
              stroke="currentColor"
              strokeWidth="3"
              fill="none"
              className="text-white/20"
            />
            <motion.circle
              cx="20"
              cy="20"
              r="16"
              stroke="url(#gradient)"
              strokeWidth="3"
              fill="none"
              strokeLinecap="round"
              initial={{ strokeDasharray: '100 100', strokeDashoffset: 100 }}
              animate={{
                strokeDasharray: '100 100',
                strokeDashoffset: 100 - score,
              }}
              transition={{ duration: 1, delay: 0.5 }}
            />
            <defs>
              <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" className="text-pink-400" stopColor="currentColor" />
                <stop offset="100%" className="text-rose-500" stopColor="currentColor" />
              </linearGradient>
            </defs>
          </svg>
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="text-xs text-white">{score}%</span>
          </div>
        </div>
        
        <div className="flex flex-col">
          <span className="text-white text-sm">{getScoreLabel(score)}</span>
          {matchedTraits.length > 0 && (
            <div className="flex items-center gap-1 text-xs text-pink-200">
              <Sparkles className="w-3 h-3" />
              <span>{matchedTraits.length} shared interests</span>
            </div>
          )}
        </div>
      </motion.div>

      {matchedTraits.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
          className="mt-2 flex flex-wrap gap-1.5"
        >
          {matchedTraits.slice(0, 3).map((trait, index) => (
            <span
              key={index}
              className="px-2 py-1 bg-pink-500/20 backdrop-blur-sm rounded-full text-xs text-pink-200 border border-pink-400/30"
            >
              {trait}
            </span>
          ))}
          {matchedTraits.length > 3 && (
            <span className="px-2 py-1 bg-white/10 backdrop-blur-sm rounded-full text-xs text-white">
              +{matchedTraits.length - 3} more
            </span>
          )}
        </motion.div>
      )}
    </div>
  );
}
