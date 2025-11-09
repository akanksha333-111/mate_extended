import { motion } from 'motion/react';
import { Heart, MessageCircle, Sparkles } from 'lucide-react';
import { Button } from './ui/button';

interface MatchModalProps {
  match: any;
  user: any;
  onClose: () => void;
  onSendMessage?: (match: any) => void;
}

export function MatchModal({ match, user, onClose, onSendMessage }: MatchModalProps) {
  const handleSendMessage = () => {
    // Navigate to chat
    if (onSendMessage) {
      onSendMessage(match);
    } else {
      onClose();
    }
  };

  return (
    <motion.div
      className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-8"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <motion.div
        className="w-full max-w-md"
        initial={{ scale: 0, rotate: -10 }}
        animate={{ scale: 1, rotate: 0 }}
        exit={{ scale: 0, rotate: 10 }}
        transition={{ type: 'spring', duration: 0.6 }}
      >
        <div className="bg-gradient-to-br from-purple-900 via-pink-900 to-rose-900 rounded-3xl p-8 shadow-2xl border border-pink-500/50 relative overflow-hidden">
          {/* Confetti effect */}
          <div className="absolute inset-0 overflow-hidden">
            {[...Array(20)].map((_, i) => (
              <motion.div
                key={i}
                className="absolute w-2 h-2 bg-pink-400 rounded-full"
                initial={{
                  x: '50%',
                  y: '50%',
                  opacity: 1,
                }}
                animate={{
                  x: `${50 + (Math.random() - 0.5) * 100}%`,
                  y: `${50 + (Math.random() - 0.5) * 100}%`,
                  opacity: 0,
                }}
                transition={{
                  duration: 1 + Math.random(),
                  delay: Math.random() * 0.5,
                }}
              />
            ))}
          </div>

          <div className="relative z-10">
            {/* Icon */}
            <motion.div
              className="flex justify-center mb-6"
              animate={{
                scale: [1, 1.2, 1],
                rotate: [0, 10, -10, 0],
              }}
              transition={{
                duration: 0.8,
                repeat: Infinity,
                repeatDelay: 2,
              }}
            >
              <div className="w-20 h-20 bg-gradient-to-br from-pink-400 to-rose-500 rounded-full flex items-center justify-center shadow-2xl shadow-pink-500/50">
                <Heart className="w-10 h-10 text-white fill-white" />
              </div>
            </motion.div>

            {/* Title */}
            <motion.h2
              className="text-4xl text-center text-white mb-2"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
            >
              It's a Match!
            </motion.h2>

            <motion.p
              className="text-center text-pink-200 mb-6"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
            >
              You and {match.name} liked each other
            </motion.p>

            {/* Profile images */}
            <motion.div
              className="flex justify-center items-center gap-4 mb-8"
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.6, type: 'spring' }}
            >
              <div className="w-24 h-24 rounded-full overflow-hidden border-4 border-pink-500 shadow-lg">
                <img
                  src="https://images.unsplash.com/photo-1591461283504-48919ae873f8?w=200"
                  alt="You"
                  className="w-full h-full object-cover"
                />
              </div>

              <motion.div
                animate={{
                  scale: [1, 1.3, 1],
                }}
                transition={{
                  duration: 1,
                  repeat: Infinity,
                }}
              >
                <Heart className="w-10 h-10 text-pink-400 fill-pink-400" />
              </motion.div>

              <div className="w-24 h-24 rounded-full overflow-hidden border-4 border-pink-500 shadow-lg">
                <img
                  src={match.photo}
                  alt={match.name}
                  className="w-full h-full object-cover"
                />
              </div>
            </motion.div>

            {/* Actions */}
            <motion.div
              className="space-y-3"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8 }}
            >
              <Button
                onClick={handleSendMessage}
                className="w-full bg-gradient-to-r from-pink-500 to-rose-500 hover:from-pink-600 hover:to-rose-600 text-white shadow-lg shadow-pink-500/50"
              >
                <MessageCircle className="w-5 h-5 mr-2" />
                Send a Message
              </Button>

              <Button
                onClick={onClose}
                variant="outline"
                className="w-full bg-white/10 border-white/20 text-white hover:bg-white/20"
              >
                Keep Discovering
              </Button>
            </motion.div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
