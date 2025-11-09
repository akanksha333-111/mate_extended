import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, ChevronLeft, ChevronRight, Heart, Send } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface Story {
  id: string;
  userId: string;
  userName: string;
  userPhoto: string;
  mediaUrl: string;
  mediaType: 'image' | 'video';
  timestamp: number;
  viewed: boolean;
}

interface StoriesProps {
  stories: Story[];
  onClose: () => void;
  currentUserId: string;
}

export function Stories({ stories, onClose, currentUserId }: StoriesProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [progress, setProgress] = useState(0);

  const currentStory = stories[currentIndex];
  const duration = 5000; // 5 seconds per story

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          handleNext();
          return 0;
        }
        return prev + (100 / (duration / 100));
      });
    }, 100);

    return () => clearInterval(interval);
  }, [currentIndex]);

  const handleNext = () => {
    if (currentIndex < stories.length - 1) {
      setCurrentIndex(currentIndex + 1);
      setProgress(0);
    } else {
      onClose();
    }
  };

  const handlePrev = () => {
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1);
      setProgress(0);
    }
  };

  if (!currentStory) return null;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 bg-black z-50 flex items-center justify-center"
    >
      {/* Progress bars */}
      <div className="absolute top-4 left-4 right-4 flex gap-1 z-20">
        {stories.map((_, index) => (
          <div key={index} className="flex-1 h-1 bg-white/30 rounded-full overflow-hidden">
            <motion.div
              className="h-full bg-white"
              initial={{ width: 0 }}
              animate={{
                width: index < currentIndex ? '100%' : index === currentIndex ? `${progress}%` : '0%',
              }}
              transition={{ duration: 0.1 }}
            />
          </div>
        ))}
      </div>

      {/* Header */}
      <div className="absolute top-8 left-4 right-4 flex items-center justify-between z-20">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full overflow-hidden border-2 border-white">
            <ImageWithFallback
              src={currentStory.userPhoto}
              alt={currentStory.userName}
              className="w-full h-full object-cover"
            />
          </div>
          <div>
            <p className="text-white">{currentStory.userName}</p>
            <p className="text-xs text-white/70">
              {Math.floor((Date.now() - currentStory.timestamp) / 3600000)}h ago
            </p>
          </div>
        </div>
        <button
          onClick={onClose}
          className="w-10 h-10 bg-black/40 backdrop-blur-md rounded-full flex items-center justify-center"
        >
          <X className="w-5 h-5 text-white" />
        </button>
      </div>

      {/* Story content */}
      <div className="relative w-full h-full flex items-center justify-center">
        {currentStory.mediaType === 'image' ? (
          <ImageWithFallback
            src={currentStory.mediaUrl}
            alt="Story"
            className="max-w-full max-h-full object-contain"
          />
        ) : (
          <video
            src={currentStory.mediaUrl}
            className="max-w-full max-h-full object-contain"
            autoPlay
            muted
            loop
          />
        )}

        {/* Navigation areas */}
        <button
          onClick={handlePrev}
          className="absolute left-0 top-0 bottom-0 w-1/3 flex items-center justify-start p-4"
          disabled={currentIndex === 0}
        >
          {currentIndex > 0 && (
            <ChevronLeft className="w-8 h-8 text-white opacity-0 group-hover:opacity-100 transition-opacity" />
          )}
        </button>
        <button
          onClick={handleNext}
          className="absolute right-0 top-0 bottom-0 w-1/3 flex items-center justify-end p-4"
        >
          <ChevronRight className="w-8 h-8 text-white opacity-0 group-hover:opacity-100 transition-opacity" />
        </button>
      </div>

      {/* Interaction bar */}
      <div className="absolute bottom-8 left-4 right-4 flex items-center gap-3 z-20">
        <input
          type="text"
          placeholder="Send message..."
          className="flex-1 px-4 py-3 bg-white/10 backdrop-blur-md border border-white/20 rounded-full text-white placeholder:text-white/50 focus:outline-none focus:border-pink-400"
        />
        <button className="w-12 h-12 bg-gradient-to-r from-pink-500 to-rose-500 rounded-full flex items-center justify-center">
          <Heart className="w-5 h-5 text-white" />
        </button>
      </div>
    </motion.div>
  );
}

export function StoriesPreview({ users, onUserClick }: { users: any[]; onUserClick: (userId: string) => void }) {
  return (
    <div className="flex gap-4 p-4 overflow-x-auto scrollbar-hide">
      {users.map((user) => (
        <button
          key={user.id}
          onClick={() => onUserClick(user.id)}
          className="flex-shrink-0 flex flex-col items-center gap-2"
        >
          <div className={`w-16 h-16 rounded-full p-0.5 ${user.hasUnviewedStory ? 'bg-gradient-to-tr from-pink-500 via-rose-500 to-orange-500' : 'bg-white/20'}`}>
            <div className="w-full h-full rounded-full overflow-hidden border-2 border-black">
              <ImageWithFallback
                src={user.photo}
                alt={user.name}
                className="w-full h-full object-cover"
              />
            </div>
          </div>
          <span className="text-xs text-white max-w-[64px] truncate">{user.name}</span>
        </button>
      ))}
    </div>
  );
}
