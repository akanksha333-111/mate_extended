import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence, useMotionValue, useTransform, PanInfo } from 'motion/react';
import { 
  MapPin, 
  Heart, 
  X as XIcon, 
  Info, 
  Verified, 
  Video, 
  Sparkles,
  Star,
  TrendingUp,
  ChevronDown,
  MessageCircle
} from 'lucide-react';
import { toast } from 'sonner';
import { projectId } from '../utils/supabase/info';
import { CompatibilityScore } from './CompatibilityScore';
import { FilterSettings } from './AdvancedFilters';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface DiscoverCardsProps {
  user: any;
  onMatch: (match: any) => void;
  onLike?: (profile: any) => void;
  onViewProfile?: (profile: any) => void;
  filters?: FilterSettings;
}

const vibeEmojis = ['😎', '🌟', '✨', '💫', '🔥', '🌈', '🎨', '🎵', '🌺', '🦋'];

// Extended mock profiles for vertical scrolling
const mockProfiles = [
  {
    userId: 'demo1',
    name: 'Sarah',
    age: 25,
    place: 'New York, NY',
    distance: 5,
    about: 'Adventure seeker and coffee enthusiast. Love exploring new places and meeting interesting people. Looking for someone to share life\'s beautiful moments with.',
    tags: ['🎨 Art', '✈️ Travel', '📚 Reading', '🎵 Music'],
    photo: 'https://images.unsplash.com/photo-1735424080768-8730f9c8a0e9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwZW9wbGUlMjBwb3J0cmFpdHMlMjBkaXZlcnNlfGVufDF8fHx8MTc2MjUyNjkxN3ww&ixlib=rb-4.1.0&q=80&w=1080',
    photos: [
      'https://images.unsplash.com/photo-1735424080768-8730f9c8a0e9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwZW9wbGUlMjBwb3J0cmFpdHMlMjBkaXZlcnNlfGVufDF8fHx8MTc2MjUyNjkxN3ww&ixlib=rb-4.1.0&q=80&w=1080',
      'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=800',
      'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=800',
    ],
    vibe: '✨',
    gender: 'female',
    verified: true,
    compatibilityScore: 85,
    matchedTraits: ['Art', 'Travel', 'Music'],
    hasVideo: true,
    videoUrl: '/video-intro',
    height: '5\'6"',
    occupation: 'Graphic Designer',
    education: 'Bachelor\'s in Fine Arts',
    drinking: 'Socially',
    smoking: 'No',
    exercise: 'Active',
    pets: 'Dog lover',
    personalityTraits: ['Creative', 'Adventurous', 'Empathetic'],
    lookingFor: 'Someone who loves art, adventure, and deep conversations over coffee',
    zodiacSign: 'Gemini',
    birthChart: {
      sun: 'Gemini',
      moon: 'Pisces',
      rising: 'Leo',
    },
  },
  {
    userId: 'demo2',
    name: 'Emma',
    age: 27,
    place: 'Brooklyn, NY',
    distance: 8,
    about: 'Yoga instructor and plant mom. Looking for someone who enjoys peaceful moments and deep conversations. Namaste! 🧘‍♀️',
    tags: ['🧘 Yoga', '🌱 Nature', '☕ Coffee', '📖 Books'],
    photo: 'https://images.unsplash.com/photo-1734764627105-b5ff03f02b2d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3b21hbiUyMHBvcnRyYWl0JTIwc21pbGV8ZW58MXx8fHwxNzYyNTQ2OTUwfDA&ixlib=rb-4.1.0&q=80&w=1080',
    vibe: '🌺',
    gender: 'female',
    verified: true,
    compatibilityScore: 92,
    matchedTraits: ['Yoga', 'Nature', 'Books'],
    hasVideo: true,
  },
  {
    userId: 'demo3',
    name: 'Michael',
    age: 29,
    place: 'Manhattan, NY',
    distance: 3,
    about: 'Tech entrepreneur with a passion for innovation. Weekend hiker and photography enthusiast. Let\'s build something amazing together!',
    tags: ['💻 Tech', '📸 Photo', '⛰️ Hiking', '🎬 Movies'],
    photo: 'https://images.unsplash.com/photo-1672685667592-0392f458f46f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtYW4lMjBwb3J0cmFpdCUyMHByb2Zlc3Npb25hbHxlbnwxfHx8fDE3NjI1OTYxNzd8MA&ixlib=rb-4.1.0&q=80&w=1080',
    vibe: '💫',
    gender: 'male',
    verified: true,
    compatibilityScore: 78,
    matchedTraits: ['Tech', 'Photography', 'Hiking'],
    hasVideo: false,
  },
  {
    userId: 'demo4',
    name: 'Olivia',
    age: 24,
    place: 'Queens, NY',
    distance: 12,
    about: 'Musician and foodie. Always up for concerts and trying new restaurants around the city. Music is my love language 🎶',
    tags: ['🎸 Music', '🍜 Food', '🎭 Theater', '🎤 Concerts'],
    photo: 'https://images.unsplash.com/photo-1762331236557-d5d73cf0523d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx5b3VuZyUyMHdvbWFuJTIwb3V0ZG9vcnxlbnwxfHx8fDE3NjI1MTM1MTN8MA&ixlib=rb-4.1.0&q=80&w=1080',
    vibe: '🎵',
    gender: 'female',
    verified: false,
    compatibilityScore: 88,
    matchedTraits: ['Music', 'Food', 'Theater'],
    hasVideo: true,
  },
  {
    userId: 'demo5',
    name: 'James',
    age: 28,
    place: 'Jersey City, NJ',
    distance: 7,
    about: 'Fitness coach and sports enthusiast. Believe in living an active and healthy lifestyle. Looking for a gym partner and more!',
    tags: ['💪 Fitness', '⚽ Sports', '🏃 Running', '🏋️ Gym'],
    photo: 'https://images.unsplash.com/photo-1624797494322-2b7693c54a12?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx5b3VuZyUyMG1hbiUyMGNhc3VhbHxlbnwxfHx8fDE3NjI2MTM1MzZ8MA&ixlib=rb-4.1.0&q=80&w=1080',
    vibe: '🔥',
    gender: 'male',
    verified: true,
    compatibilityScore: 81,
    matchedTraits: ['Fitness', 'Sports', 'Running'],
    hasVideo: false,
  },
  {
    userId: 'demo6',
    name: 'Sophia',
    age: 26,
    place: 'Hoboken, NJ',
    distance: 9,
    about: 'Graphic designer with a love for art and creativity. Always looking for inspiration in everyday life. Let\'s create something beautiful!',
    tags: ['🎨 Design', '🖌️ Art', '📱 Digital', '☕ Coffee'],
    photo: 'https://images.unsplash.com/photo-1551524779-dc6cc00eb2bb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwZXJzb24lMjBwb3J0cmFpdCUyMGhhcHB5fGVufDF8fHx8MTc2MjU2MDg3Nnww&ixlib=rb-4.1.0&q=80&w=1080',
    vibe: '🎨',
    gender: 'female',
    verified: true,
    compatibilityScore: 90,
    matchedTraits: ['Design', 'Art', 'Coffee'],
    hasVideo: true,
  },
];

export function DiscoverCards({ user, onMatch, onLike, onViewProfile, filters }: DiscoverCardsProps) {
  const [profiles, setProfiles] = useState<any[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [loading, setLoading] = useState(true);
  const [showInfo, setShowInfo] = useState(false);
  const [slideUpIndex, setSlideUpIndex] = useState<number | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const y = useMotionValue(0);

  useEffect(() => {
    fetchProfiles();
  }, []);

  const fetchProfiles = async () => {
    try {
      const response = await fetch(
        `https://${projectId}.supabase.co/functions/v1/make-server-fa37b4ac/discover`,
        {
          headers: {
            'Authorization': `Bearer ${user.accessToken}`,
          },
        }
      );

      const data = await response.json();

      if (data.error) {
        setProfiles(mockProfiles);
        setLoading(false);
        return;
      }

      setProfiles(data.length > 0 ? data : mockProfiles);
      setLoading(false);
    } catch (error) {
      console.error('Failed to fetch profiles:', error);
      setProfiles(mockProfiles);
      setLoading(false);
    }
  };

  const handleLike = async (profile: any) => {
    try {
      const response = await fetch(
        `https://${projectId}.supabase.co/functions/v1/make-server-fa37b4ac/like`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${user.accessToken}`,
          },
          body: JSON.stringify({
            targetUserId: profile.userId,
          }),
        }
      );

      const data = await response.json();

      // Simulation toggle: enable developer-simulated matches by setting
      // localStorage.simulateMatches = '1' (or add ?simulateMatches=1 to the URL).
      const simulateFlag = typeof window !== 'undefined' && (
        localStorage.getItem('simulateMatches') === '1' ||
        window.location.search.includes('simulateMatches=1')
      );
      const simulatedProb = Number(localStorage.getItem('simulateProb')) || 0.25;

      const isMatch = simulateFlag ? (Math.random() < simulatedProb) : Boolean(data.match);

      if (isMatch) {
        // Show match modal first
        onMatch(profile);
      }

      // Notify parent component about the like so it can switch to chat
      if (onLike) {
        onLike(profile);
      }

      toast.success('Liked! Opening chat...');
      
      // Move to next profile (smooth scroll)
      scrollToNext();
    } catch (error) {
      console.error('Failed to like profile:', error);
      toast.error('Failed to like profile');
    }
  };

  const handlePass = async (profile: any) => {
    try {
      await fetch(
        `https://${projectId}.supabase.co/functions/v1/make-server-fa37b4ac/pass`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${user.accessToken}`,
          },
          body: JSON.stringify({
            targetUserId: profile.userId,
          }),
        }
      );

      // No UI change here; UI is handled by passAndSlide which animates then advances the index.
    } catch (error) {
      console.error('Failed to pass profile:', error);
    }
  };

  // Trigger slide-up animation for the current card, then advance index.
  const passAndSlide = (profile: any, index: number) => {
    // start animation for this index
    setSlideUpIndex(index);

    // Fire off the pass API call but don't await it (optimistic UI)
    handlePass(profile).catch(() => {});

    // After the animation finishes, advance the index
    const ANIM_MS = 380; // must match transition duration below
    setTimeout(() => {
      setSlideUpIndex(null);
      setProfiles((prevProfiles) => {
        // remove the passed profile by filtering on userId
        const newProfiles = prevProfiles.filter((p) => p.userId !== profile.userId);
        // if we removed a profile before the current index, the index should shift down
        if (newProfiles.length === 0) return newProfiles;
        setCurrentIndex((prevIdx) => {
          // If we passed a profile earlier in the list, decrease index; else keep it
          const removedIndex = index;
          let nextIdx = prevIdx;
          if (removedIndex <= prevIdx && prevIdx > 0) {
            nextIdx = prevIdx - 1;
          }
          // Clamp
          return Math.min(Math.max(nextIdx, 0), newProfiles.length - 1);
        });
        return newProfiles;
      });
    }, ANIM_MS + 30);
  };

  // Optionally, when a card advances naturally (e.g., swipe up), you may want to
  // show the detailed view for the newly active profile. We'll set showInfo to true
  // shortly after the index updates when using passAndSlide so it matches the
  // 'swipe up' behavior.
  useEffect(() => {
    // If showInfo was just false and we have a valid profile, open details.
    // This effect is intentionally light-weight and only runs when currentIndex changes.
    if (profiles.length > 0) {
      // small delay to allow any layout updates/animations
      const t = setTimeout(() => {
        setShowInfo(true);
      }, 120);
      return () => clearTimeout(t);
    }
  }, [currentIndex]);

  const handleScroll = (e: React.UIEvent<HTMLDivElement>) => {
    const container = e.currentTarget;
    const scrollPosition = container.scrollTop;
    const cardHeight = container.clientHeight;
    const newIndex = Math.round(scrollPosition / cardHeight);
    
    if (newIndex !== currentIndex && newIndex >= 0 && newIndex < profiles.length) {
      setCurrentIndex(newIndex);
      setShowInfo(false);
    }
  };

  const scrollToNext = () => {
    if (currentIndex < profiles.length - 1 && containerRef.current) {
      const nextIndex = currentIndex + 1;
      containerRef.current.scrollTo({
        top: nextIndex * containerRef.current.clientHeight,
        behavior: 'smooth'
      });
    }
  };

  if (loading) {
    return (
      <div className="flex-1 flex items-center justify-center bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
          className="w-12 h-12 border-4 border-pink-500 border-t-transparent rounded-full"
        />
      </div>
    );
  }

  if (profiles.length === 0) {
    return (
      <div className="flex-1 flex items-center justify-center p-8 bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950">
        <div className="text-center">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: 'spring' }}
            className="w-24 h-24 bg-gradient-to-br from-pink-400 to-rose-500 rounded-full flex items-center justify-center mx-auto mb-6 shadow-2xl shadow-pink-500/50"
          >
            <Heart className="w-12 h-12 text-white" />
          </motion.div>
          <h2 className="text-3xl text-white mb-3">No More Profiles</h2>
          <p className="text-slate-400">Check back later for new matches!</p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex-1 overflow-hidden bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 relative">
      {/* Scrollable container with snap scroll */}
      <div
        ref={containerRef}
        className="h-full overflow-y-scroll snap-y snap-mandatory scrollbar-hide"
        onScroll={handleScroll}
        style={{
          scrollbarWidth: 'none',
          msOverflowStyle: 'none',
          WebkitOverflowScrolling: 'touch'
        }}
      >
        {profiles.map((profile, index) => (
          <div
            key={profile.userId}
            className="h-full w-full snap-start snap-always relative"
          >
            <motion.div
              className="h-full w-full relative"
              initial={{ opacity: 0 }}
              animate={{ 
                opacity: currentIndex === index ? 1 : 0.3,
                translateY: slideUpIndex === index ? '-120%' : '0%'
              }}
              transition={{ duration: 0.38 }}
            >
              {/* Background Image */}
              <div className="absolute inset-0">
                <ImageWithFallback
                  src={profile.photo}
                  alt={profile.name}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />
              </div>

              {/* Top Section - Badges */}
              <div className="absolute top-6 left-6 right-6 flex items-start justify-between z-10">
                <div className="flex flex-col gap-2">
                  {profile.verified && (
                    <motion.div
                      initial={{ scale: 0, x: -20 }}
                      animate={{ scale: currentIndex === index ? 1 : 0, x: 0 }}
                      transition={{ delay: 0.2 }}
                      className="px-3 py-1.5 bg-green-500/20 backdrop-blur-md rounded-full flex items-center gap-1.5 border border-green-400/30"
                    >
                      <Verified className="w-4 h-4 text-green-400" />
                      <span className="text-xs text-green-400">Verified</span>
                    </motion.div>
                  )}
                  {profile.hasVideo && (
                    <motion.div
                      initial={{ scale: 0, x: -20 }}
                      animate={{ scale: currentIndex === index ? 1 : 0, x: 0 }}
                      transition={{ delay: 0.3 }}
                      className="px-3 py-1.5 bg-purple-500/20 backdrop-blur-md rounded-full flex items-center gap-1.5 border border-purple-400/30"
                    >
                      <Video className="w-4 h-4 text-purple-400" />
                      <span className="text-xs text-purple-400">Video Profile</span>
                    </motion.div>
                  )}
                </div>

                {/* Vibe emoji */}
                {profile.vibe && (
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: currentIndex === index ? 1 : 0 }}
                    transition={{ delay: 0.3 }}
                    className="w-14 h-14 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center text-3xl shadow-lg"
                  >
                    {profile.vibe}
                  </motion.div>
                )}
              </div>

              {/* Center - Scroll hint */}
              {currentIndex === 0 && index === 0 && (
                <motion.div
                  className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2"
                  initial={{ opacity: 0, y: 0 }}
                  animate={{ opacity: [0, 1, 0], y: [0, 20, 0] }}
                  transition={{ duration: 2, repeat: Infinity, delay: 1 }}
                >
                  <div className="flex flex-col items-center gap-2 text-white/60">
                    <ChevronDown className="w-8 h-8" />
                    <span className="text-sm">Scroll for more</span>
                  </div>
                </motion.div>
              )}

              {/* Bottom Section - Profile Info */}
              <div className="absolute bottom-0 left-0 right-0 p-6 lg:p-8 z-10">
                <div className="max-w-4xl mx-auto">
                  <AnimatePresence mode="wait">
                    {!showInfo ? (
                      <motion.div
                        key="basic-info"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        transition={{ delay: currentIndex === index ? 0.4 : 0 }}
                      >
                        {/* Compatibility Score */}
                        {profile.compatibilityScore && (
                          <div className="mb-4">
                            <div className="flex items-center gap-3 mb-2">
                              <div className="flex-1 h-2 bg-slate-800/50 backdrop-blur-sm rounded-full overflow-hidden">
                                <motion.div
                                  className="h-full bg-gradient-to-r from-pink-500 to-rose-500"
                                  initial={{ width: 0 }}
                                  animate={{ width: currentIndex === index ? `${profile.compatibilityScore}%` : 0 }}
                                  transition={{ delay: 0.6, duration: 1 }}
                                />
                              </div>
                              <span className="text-white px-3 py-1 bg-pink-500/20 backdrop-blur-sm rounded-full text-sm border border-pink-400/30">
                                {profile.compatibilityScore}% Match
                              </span>
                            </div>
                          </div>
                        )}

                        <h2 className="text-4xl lg:text-5xl text-white mb-3">
                          {profile.name}, {profile.age}
                        </h2>
                        
                        <div className="flex items-center gap-2 text-slate-200 mb-4">
                          <MapPin className="w-5 h-5" />
                          <span className="text-lg">{profile.place} • {profile.distance} km away</span>
                        </div>

                        {profile.tags && profile.tags.length > 0 && (
                          <div className="flex flex-wrap gap-2 mb-6">
                            {profile.tags.slice(0, 4).map((tag: string, tagIndex: number) => (
                              <motion.span
                                key={tag}
                                initial={{ opacity: 0, scale: 0 }}
                                animate={{ 
                                  opacity: currentIndex === index ? 1 : 0, 
                                  scale: currentIndex === index ? 1 : 0 
                                }}
                                transition={{ delay: 0.5 + tagIndex * 0.1 }}
                                className="px-4 py-2 bg-white/10 backdrop-blur-md rounded-full text-sm text-white border border-white/20"
                              >
                                {tag}
                              </motion.span>
                            ))}
                          </div>
                        )}

                        {/* Action Buttons */}
                        <div className="flex items-center justify-center gap-6 mt-8">
                          <motion.button
                            onClick={() => passAndSlide(profile, index)}
                            className="w-16 h-16 lg:w-20 lg:h-20 bg-white/10 backdrop-blur-xl rounded-full flex items-center justify-center border border-white/20 hover:bg-white/20 hover:scale-110 transition-all"
                            whileHover={{ scale: 1.1 }}
                            whileTap={{ scale: 0.95 }}
                            initial={{ opacity: 0, scale: 0 }}
                            animate={{ opacity: currentIndex === index ? 1 : 0, scale: currentIndex === index ? 1 : 0 }}
                            transition={{ delay: 0.7 }}
                          >
                            <XIcon className="w-8 h-8 lg:w-10 lg:h-10 text-slate-300" />
                          </motion.button>

                          <motion.button
                            onClick={() => onViewProfile ? onViewProfile(profile) : setShowInfo(!showInfo)}
                            className="w-14 h-14 lg:w-16 lg:h-16 bg-white/10 backdrop-blur-xl rounded-full flex items-center justify-center border border-white/20 hover:bg-white/20 hover:scale-110 transition-all"
                            whileHover={{ scale: 1.1 }}
                            whileTap={{ scale: 0.95 }}
                            initial={{ opacity: 0, scale: 0 }}
                            animate={{ opacity: currentIndex === index ? 1 : 0, scale: currentIndex === index ? 1 : 0 }}
                            transition={{ delay: 0.8 }}
                          >
                            <Info className="w-6 h-6 lg:w-7 lg:h-7 text-white" />
                          </motion.button>

                          <motion.button
                            onClick={() => handleLike(profile)}
                            className="w-20 h-20 lg:w-24 lg:h-24 bg-gradient-to-br from-pink-500 to-rose-500 rounded-full flex items-center justify-center shadow-2xl shadow-pink-500/50 hover:scale-110 transition-all"
                            whileHover={{ scale: 1.1 }}
                            whileTap={{ scale: 0.95 }}
                            initial={{ opacity: 0, scale: 0 }}
                            animate={{ opacity: currentIndex === index ? 1 : 0, scale: currentIndex === index ? 1 : 0 }}
                            transition={{ delay: 0.9 }}
                          >
                            <Heart className="w-10 h-10 lg:w-12 lg:h-12 text-white fill-white" />
                          </motion.button>
                        </div>
                      </motion.div>
                    ) : (
                      <motion.div
                        key="detailed-info"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        className="bg-black/60 backdrop-blur-xl rounded-3xl p-6 lg:p-8 border border-white/10"
                      >
                        <div className="flex items-start justify-between mb-4">
                          <div>
                            <h3 className="text-2xl text-white mb-1">About {profile.name}</h3>
                            {profile.matchedTraits && profile.matchedTraits.length > 0 && (
                              <div className="flex flex-wrap gap-2 mt-2">
                                {profile.matchedTraits.map((trait: string) => (
                                  <span
                                    key={trait}
                                    className="px-3 py-1 bg-pink-500/20 rounded-full text-xs text-pink-400 border border-pink-500/30"
                                  >
                                    ✨ {trait}
                                  </span>
                                ))}
                              </div>
                            )}
                          </div>
                          <button
                            onClick={() => setShowInfo(false)}
                            className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-white/20 transition-all"
                          >
                            <XIcon className="w-5 h-5 text-white" />
                          </button>
                        </div>

                        {profile.about && (
                          <p className="text-slate-200 leading-relaxed mb-6">
                            {profile.about}
                          </p>
                        )}

                        {profile.tags && profile.tags.length > 0 && (
                          <div>
                            <h4 className="text-white mb-3">Interests</h4>
                            <div className="flex flex-wrap gap-2">
                              {profile.tags.map((tag: string) => (
                                <span
                                  key={tag}
                                  className="px-4 py-2 bg-slate-800/50 rounded-xl text-sm text-white border border-slate-700/50"
                                >
                                  {tag}
                                </span>
                              ))}
                            </div>
                          </div>
                        )}

                        <div className="flex gap-3 mt-6">
                          <button
                            onClick={() => {
                              passAndSlide(profile, index);
                              setShowInfo(false);
                            }}
                            className="flex-1 py-4 bg-white/10 hover:bg-white/20 rounded-xl text-white transition-all flex items-center justify-center gap-2"
                          >
                            <XIcon className="w-5 h-5" />
                            Pass
                          </button>
                          <button
                            onClick={() => {
                              handleLike(profile);
                              setShowInfo(false);
                            }}
                            className="flex-1 py-4 bg-gradient-to-r from-pink-500 to-rose-500 hover:from-pink-600 hover:to-rose-600 rounded-xl text-white transition-all flex items-center justify-center gap-2 shadow-lg shadow-pink-500/30"
                          >
                            <Heart className="w-5 h-5 fill-white" />
                            Like
                          </button>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </div>

              {/* Profile Counter */}
              <div className="absolute top-6 left-1/2 transform -translate-x-1/2 z-10">
                <div className="flex items-center gap-1 px-4 py-2 bg-black/40 backdrop-blur-md rounded-full">
                  <span className="text-white text-sm">{index + 1} / {profiles.length}</span>
                </div>
              </div>
            </motion.div>
          </div>
        ))}
      </div>

      {/* Hide scrollbar */}
      <style>{`
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
      `}</style>
    </div>
  );
}
