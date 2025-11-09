import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Stars, Brain, MessageCircleHeart, Video } from 'lucide-react';
import { Button } from './ui/button';

interface FeaturesShowcaseProps {
  onComplete: () => void;
}

const features = [
  {
    icon: Stars,
    title: 'Astrological Matching',
    description: 'Cosmic compatibility that goes beyond the surface',
    gradient: 'from-purple-500 to-pink-500',
  },
  {
    icon: Brain,
    title: 'Smart Algorithm',
    description: 'AI-powered matching that learns your preferences',
    gradient: 'from-pink-500 to-rose-500',
  },
  {
    icon: MessageCircleHeart,
    title: 'Meaningful Chats',
    description: 'Connect through authentic conversations',
    gradient: 'from-rose-500 to-orange-500',
  },
  {
    icon: Video,
    title: 'Videos & Voice Intros',
    description: 'Show your true self with video and voice profiles',
    gradient: 'from-orange-500 to-amber-500',
  },
];

export function FeaturesShowcase({ onComplete }: FeaturesShowcaseProps) {
  const [currentFeature, setCurrentFeature] = useState(0);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const progressInterval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          setCurrentFeature((curr) => {
            if (curr >= features.length - 1) {
              clearInterval(progressInterval);
              setTimeout(onComplete, 500);
              return curr;
            }
            return curr + 1;
          });
          return 0;
        }
        return prev + 2;
      });
    }, 60);

    return () => clearInterval(progressInterval);
  }, [onComplete]);

  return (
    <div className="h-screen w-full bg-gradient-to-br from-purple-950 via-pink-950 to-rose-950 flex flex-col items-center justify-center p-8 relative overflow-hidden">
      {/* Animated background shapes */}
      <motion.div
        className="absolute inset-0 opacity-20"
        animate={{
          background: [
            'radial-gradient(circle at 20% 50%, rgba(236, 72, 153, 0.3) 0%, transparent 50%)',
            'radial-gradient(circle at 80% 50%, rgba(236, 72, 153, 0.3) 0%, transparent 50%)',
            'radial-gradient(circle at 20% 50%, rgba(236, 72, 153, 0.3) 0%, transparent 50%)',
          ],
        }}
        transition={{ duration: 8, repeat: Infinity }}
      />

      {/* Feature display */}
      <div className="relative z-10 w-full max-w-2xl">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentFeature}
            initial={{ opacity: 0, rotateY: -90, scale: 0.8 }}
            animate={{ opacity: 1, rotateY: 0, scale: 1 }}
            exit={{ opacity: 0, rotateY: 90, scale: 0.8 }}
            transition={{ duration: 0.6, ease: [0.34, 1.56, 0.64, 1] }}
            className="bg-black/40 backdrop-blur-xl rounded-3xl p-12 shadow-2xl border border-white/10"
          >
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.2, type: 'spring' }}
              className="mb-8 flex justify-center"
            >
              <div className={`w-24 h-24 bg-gradient-to-br ${features[currentFeature].gradient} rounded-3xl flex items-center justify-center shadow-2xl`}>
                {(() => {
                  const Icon = features[currentFeature].icon;
                  return <Icon className="w-12 h-12 text-white" />;
                })()}
              </div>
            </motion.div>

            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="text-4xl text-center mb-4 text-white"
            >
              {features[currentFeature].title}
            </motion.h2>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
              className="text-center text-xl text-pink-200"
            >
              {features[currentFeature].description}
            </motion.p>
          </motion.div>
        </AnimatePresence>

        {/* Progress indicators */}
        <div className="mt-12 flex gap-3 justify-center">
          {features.map((_, index) => (
            <div key={index} className="relative">
              <div className="w-16 h-1 bg-white/20 rounded-full overflow-hidden">
                <motion.div
                  className={`h-full bg-gradient-to-r ${features[index].gradient}`}
                  initial={{ width: '0%' }}
                  animate={{
                    width: index < currentFeature ? '100%' : index === currentFeature ? `${progress}%` : '0%',
                  }}
                  transition={{ duration: 0.3 }}
                />
              </div>
            </div>
          ))}
        </div>

        {/* Skip button */}
        <motion.div
          className="mt-8 flex justify-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
        >
          <Button
            onClick={onComplete}
            variant="ghost"
            className="text-pink-300 hover:text-pink-100 hover:bg-pink-900/30"
          >
            Skip
          </Button>
        </motion.div>
      </div>
    </div>
  );
}
