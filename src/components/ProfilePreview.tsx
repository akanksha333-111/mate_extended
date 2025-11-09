import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { MapPin, Calendar, Heart, Sparkles, ChevronRight } from 'lucide-react';
import { Button } from './ui/button';
import { ScrollArea } from './ui/scroll-area';
import { projectId, publicAnonKey } from '../utils/supabase/info';

interface ProfilePreviewProps {
  user: any;
  onComplete: () => void;
}

export function ProfilePreview({ user, onComplete }: ProfilePreviewProps) {
  const [curtainOpen, setCurtainOpen] = useState(false);
  const [profile, setProfile] = useState<any>(null);

  useEffect(() => {
    // Fetch profile data
    const fetchProfile = async () => {
      try {
        const response = await fetch(
          `https://${projectId}.supabase.co/functions/v1/make-server-fa37b4ac/profile/${user.id}`,
          {
            headers: {
              'Authorization': `Bearer ${user.accessToken}`,
            },
          }
        );
        const data = await response.json();
        setProfile(data);
      } catch (error) {
        console.error('Failed to fetch profile:', error);
      }
    };

    fetchProfile();

    // Open curtain after a short delay (faster UX)
    const timer = setTimeout(() => {
      setCurtainOpen(true);
    }, 200);

    return () => clearTimeout(timer);
  }, [user]);

  if (!profile) {
    return (
      <div className="h-screen w-full bg-gradient-to-br from-purple-950 via-pink-950 to-rose-950 flex items-center justify-center">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
        >
          <Sparkles className="w-12 h-12 text-pink-400" />
        </motion.div>
      </div>
    );
  }

  return (
    <div className="h-screen w-full bg-gradient-to-br from-purple-950 via-pink-950 to-rose-950 flex items-center justify-center p-8 relative overflow-hidden">
      {/* Curtain effect */}
      <motion.div
        className="absolute inset-0 bg-gradient-to-r from-purple-900 via-pink-900 to-rose-900 z-50"
        initial={{ scaleX: 1 }}
        animate={{ scaleX: curtainOpen ? 0 : 1 }}
        transition={{ duration: 1.5, ease: [0.76, 0, 0.24, 1] }}
        style={{ transformOrigin: 'left' }}
      />

      <motion.div
        className="absolute inset-0 bg-gradient-to-l from-purple-900 via-pink-900 to-rose-900 z-50"
        initial={{ scaleX: 1 }}
        animate={{ scaleX: curtainOpen ? 0 : 1 }}
        transition={{ duration: 1.5, ease: [0.76, 0, 0.24, 1] }}
        style={{ transformOrigin: 'right' }}
      />

      {/* Profile card */}
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: curtainOpen ? 1 : 0, scale: curtainOpen ? 1 : 0.9 }}
  transition={{ delay: 0.2, duration: 0.6 }}
        className="w-full max-w-md relative z-10"
      >
        <div className="bg-black/40 backdrop-blur-xl rounded-3xl overflow-hidden shadow-2xl border border-white/10">
          <ScrollArea className="h-[600px]">
            {/* Photo */}
            <div className="relative h-80">
              <img
                src={profile.photo}
                alt={profile.name}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
              
              {/* Name and age overlay */}
              <div className="absolute bottom-6 left-6 right-6">
                <motion.h1
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 }}
                  className="text-4xl text-white mb-1"
                >
                  {profile.name}, {profile.age}
                </motion.h1>
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.4 }}
                  className="flex items-center gap-2 text-pink-200"
                >
                  <MapPin className="w-4 h-4" />
                  <span>{profile.place}</span>
                </motion.div>
              </div>

              {/* Vibe emoji */}
              {profile.vibe && (
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 0.45, type: 'spring' }}
                  className="absolute top-6 right-6 w-12 h-12 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center text-2xl"
                >
                  {profile.vibe}
                </motion.div>
              )}
            </div>

            {/* Content */}
            <div className="p-6 space-y-6">
              {/* About */}
              {profile.about && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5 }}
                >
                  <h3 className="text-white mb-2">About</h3>
                  <p className="text-pink-200/80">{profile.about}</p>
                </motion.div>
              )}

              {/* Tags */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.55 }}
              >
                <h3 className="text-white mb-3">Interests</h3>
                <div className="flex flex-wrap gap-2">
                  {profile.tags.map((tag: string, index: number) => (
                    <motion.div
                      key={tag}
                      initial={{ opacity: 0, scale: 0 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: 0.56 + index * 0.03, type: 'spring' }}
                      className="px-4 py-2 bg-gradient-to-r from-pink-500/20 to-rose-500/20 backdrop-blur-sm rounded-full text-pink-200 border border-pink-400/30"
                    >
                      {tag}
                    </motion.div>
                  ))}
                </div>
              </motion.div>

              {/* Looking for */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 2.3 }}
                className="flex items-center gap-3 p-4 bg-white/10 rounded-xl border border-white/20"
              >
                <Heart className="w-5 h-5 text-pink-400" />
                <div>
                  <p className="text-sm text-pink-200/60">Looking for</p>
                  <p className="text-white capitalize">{profile.genderPreference === 'everyone' ? 'Everyone' : profile.genderPreference}</p>
                </div>
              </motion.div>
            </div>
          </ScrollArea>

          {/* Action button */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.8 }}
            className="p-6 border-t border-white/10"
          >
            <Button
              onClick={onComplete}
              className="w-full bg-gradient-to-r from-pink-500 to-rose-500 hover:from-pink-600 hover:to-rose-600 text-white shadow-lg shadow-pink-500/50"
            >
              Proceed to Discover
              <ChevronRight className="w-5 h-5 ml-2" />
            </Button>
          </motion.div>
        </div>
      </motion.div>
    </div>
  );
}
