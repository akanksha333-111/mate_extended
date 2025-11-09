import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, RefreshCw, X } from 'lucide-react';

interface IcebreakerSuggestionsProps {
  recipientName: string;
  commonInterests?: string[];
  onSelect: (message: string) => void;
  onClose: () => void;
}

export function IcebreakerSuggestions({
  recipientName,
  commonInterests = [],
  onSelect,
  onClose
}: IcebreakerSuggestionsProps) {
  const [currentSet, setCurrentSet] = useState(0);

  const icebreakers = [
    [
      `Hey ${recipientName}! Your profile caught my eye 😊`,
      `What's the best adventure you've been on?`,
      `If you could have dinner with anyone, who would it be?`,
      `What's your go-to karaoke song? 🎤`,
    ],
    [
      `Hey! What's something that always makes you smile?`,
      `Dream vacation destination? ✈️`,
      `Coffee or tea person? ☕`,
      `What's a hidden talent of yours?`,
    ],
    [
      `Hi ${recipientName}! What's the best concert you've been to?`,
      `Favorite way to spend a Sunday?`,
      `What's your comfort food? 🍕`,
      `Morning person or night owl? 🌙`,
    ],
  ];

  // Add interest-based icebreakers
  if (commonInterests.length > 0) {
    const interestIcebreakers = commonInterests.map(interest => 
      `I see you're into ${interest}! What got you started with that?`
    );
    icebreakers[0] = [...interestIcebreakers, ...icebreakers[0]];
  }

  const handleRefresh = () => {
    setCurrentSet((prev) => (prev + 1) % icebreakers.length);
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="absolute bottom-full left-0 right-0 mb-2 p-4 bg-black/90 backdrop-blur-xl rounded-2xl border border-white/10 shadow-2xl"
    >
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <Sparkles className="w-4 h-4 text-pink-400" />
          <span className="text-white">Icebreaker Ideas</span>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={handleRefresh}
            className="w-8 h-8 bg-white/10 rounded-full flex items-center justify-center hover:bg-white/20 transition-all"
          >
            <RefreshCw className="w-4 h-4 text-white" />
          </button>
          <button
            onClick={onClose}
            className="w-8 h-8 bg-white/10 rounded-full flex items-center justify-center hover:bg-white/20 transition-all"
          >
            <X className="w-4 h-4 text-white" />
          </button>
        </div>
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={currentSet}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          className="space-y-2"
        >
          {icebreakers[currentSet].map((icebreaker, index) => (
            <motion.button
              key={index}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
              onClick={() => onSelect(icebreaker)}
              className="w-full p-3 bg-white/5 hover:bg-gradient-to-r hover:from-pink-500/20 hover:to-rose-500/20 rounded-xl text-left text-white text-sm transition-all border border-white/10 hover:border-pink-400/30"
            >
              {icebreaker}
            </motion.button>
          ))}
        </motion.div>
      </AnimatePresence>
    </motion.div>
  );
}
