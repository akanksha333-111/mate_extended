import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Play, SkipForward } from 'lucide-react';
import { Button } from './ui/button';

interface IntroVideoProps {
  onComplete: () => void;
}

export function IntroVideo({ onComplete }: IntroVideoProps) {
  const [showVideo, setShowVideo] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowVideo(true);
    }, 500);

    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (showVideo) {
      const autoComplete = setTimeout(() => {
        onComplete();
      }, 8000);

      return () => clearTimeout(autoComplete);
    }
  }, [showVideo, onComplete]);

  return (
    <div className="h-screen w-full bg-black flex items-center justify-center relative overflow-hidden">
      {/* Curtain opening effect */}
      <motion.div
        className="absolute inset-0 bg-gradient-to-r from-purple-900 via-pink-900 to-rose-900 z-20"
        initial={{ scaleY: 1 }}
        animate={{ scaleY: 0 }}
        transition={{ duration: 1.5, ease: [0.76, 0, 0.24, 1] }}
        style={{ transformOrigin: 'top' }}
      />

      <AnimatePresence>
        {showVideo && (
          <motion.div
            className="w-full max-w-4xl px-8"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.8 }}
          >
            {/* Video mockup with content */}
            <div className="relative aspect-video bg-gradient-to-br from-purple-950 to-pink-950 rounded-2xl overflow-hidden shadow-2xl shadow-pink-500/30">
              {/* Animated gradient overlay */}
              <motion.div
                className="absolute inset-0 bg-gradient-to-br from-purple-500/20 via-pink-500/20 to-rose-500/20"
                animate={{
                  opacity: [0.3, 0.6, 0.3],
                }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                }}
              />

              {/* Content */}
              <div className="relative z-10 h-full flex flex-col items-center justify-center p-12 text-center">
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 1, type: 'spring' }}
                  className="mb-8"
                >
                  <div className="w-20 h-20 bg-gradient-to-br from-pink-400 to-rose-500 rounded-full flex items-center justify-center mx-auto shadow-lg shadow-pink-500/50">
                    <Play className="w-10 h-10 text-white fill-white ml-1" />
                  </div>
                </motion.div>

                <motion.h2
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 1.5 }}
                  className="text-5xl mb-6 text-white"
                >
                  Why Use Mate?
                </motion.h2>

                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 2 }}
                  className="space-y-4 max-w-2xl"
                >
                  <p className="text-xl text-pink-100">
                    Because finding your perfect match shouldn't be left to chance
                  </p>
                  <p className="text-pink-200/80">
                    We combine cutting-edge technology with the wisdom of the stars to help you discover meaningful connections
                  </p>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 3 }}
                  className="mt-8 grid grid-cols-2 gap-4 text-sm"
                >
                  {['Smart Matching', 'Real Connections', 'Cosmic Insights', 'Authentic Profiles'].map((item, i) => (
                    <motion.div
                      key={item}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 3.5 + i * 0.2 }}
                      className="px-4 py-2 bg-white/10 backdrop-blur-sm rounded-lg text-white"
                    >
                      {item}
                    </motion.div>
                  ))}
                </motion.div>
              </div>
            </div>

            {/* Skip button */}
            <motion.div
              className="mt-8 flex justify-center"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 2 }}
            >
              <Button
                onClick={onComplete}
                variant="ghost"
                className="text-pink-300 hover:text-pink-100 hover:bg-pink-900/30"
              >
                <SkipForward className="w-4 h-4 mr-2" />
                Skip
              </Button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
