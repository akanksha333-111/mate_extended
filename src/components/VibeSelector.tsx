import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Check, Clock } from 'lucide-react';
import { Button } from './ui/button';
import { toast } from 'sonner@2.0.3';
import { projectId, publicAnonKey } from '../utils/supabase/info';

interface VibeSelectorProps {
  user: any;
}

const vibes = [
  '😎', '🌟', '✨', '💫', '🔥', '🌈', '🎨', '🎵',
  '🌺', '🦋', '🌙', '⭐', '💖', '🌸', '🎪', '🎭',
  '🎯', '🎲', '🎸', '🎹', '🎺', '🎻', '🎬', '📚',
  '🌊', '🏔️', '🌴', '🌵', '🍃', '🌿', '☕', '🍕'
];

export function VibeSelector({ user }: VibeSelectorProps) {
  const [selectedVibe, setSelectedVibe] = useState<string | null>(null);
  const [currentVibe, setCurrentVibe] = useState<string | null>(null);
  const [lastUpdate, setLastUpdate] = useState<string | null>(null);
  const [canUpdate, setCanUpdate] = useState(true);
  const [hoursRemaining, setHoursRemaining] = useState(0);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    // Check if user can update vibe
    if (lastUpdate) {
      const lastUpdateTime = new Date(lastUpdate);
      const now = new Date();
      const hoursSinceUpdate = (now.getTime() - lastUpdateTime.getTime()) / (1000 * 60 * 60);

      if (hoursSinceUpdate < 24) {
        setCanUpdate(false);
        setHoursRemaining(Math.ceil(24 - hoursSinceUpdate));
      } else {
        setCanUpdate(true);
        setHoursRemaining(0);
      }
    }
  }, [lastUpdate]);

  const handleVibeSelect = (vibe: string) => {
    if (canUpdate) {
      setSelectedVibe(vibe);
    }
  };

  const handleSave = async () => {
    if (!selectedVibe || !canUpdate) return;

    setLoading(true);

    try {
      const response = await fetch(
        `https://${projectId}.supabase.co/functions/v1/make-server-fa37b4ac/vibe/update`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${user.accessToken}`,
          },
          body: JSON.stringify({ vibe: selectedVibe }),
        }
      );

      const data = await response.json();

      if (data.error) {
        if (data.hoursRemaining) {
          setHoursRemaining(data.hoursRemaining);
          setCanUpdate(false);
          toast.error(`You can change your vibe in ${data.hoursRemaining} hours`);
        } else {
          toast.error(data.error);
        }
        setLoading(false);
        return;
      }

      toast.success('Vibe updated successfully!');
      setCurrentVibe(selectedVibe);
      setLastUpdate(new Date().toISOString());
      setCanUpdate(false);
      setHoursRemaining(24);
      setLoading(false);
    } catch (error) {
      console.error('Failed to update vibe:', error);
      toast.error('Failed to update vibe');
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Current vibe */}
      {currentVibe && (
        <div className="p-6 bg-white/10 rounded-xl border border-white/20 text-center">
          <p className="text-pink-200/80 mb-3">Your Current Vibe</p>
          <div className="text-6xl mb-3">{currentVibe}</div>
          {!canUpdate && (
            <div className="flex items-center justify-center gap-2 text-sm text-pink-200/60">
              <Clock className="w-4 h-4" />
              <span>Can change in {hoursRemaining} hours</span>
            </div>
          )}
        </div>
      )}

      {/* Info */}
      <div className="p-4 bg-pink-500/10 rounded-xl border border-pink-500/30">
        <p className="text-sm text-pink-200/80">
          {canUpdate
            ? 'Choose an emoji that represents your current vibe. You can only change it once every 24 hours.'
            : `You've recently changed your vibe. Come back in ${hoursRemaining} hours to change it again.`
          }
        </p>
      </div>

      {/* Vibe grid */}
      <div className="grid grid-cols-6 gap-3">
        {vibes.map((vibe) => (
          <motion.button
            key={vibe}
            onClick={() => handleVibeSelect(vibe)}
            disabled={!canUpdate}
            whileHover={canUpdate ? { scale: 1.1 } : {}}
            whileTap={canUpdate ? { scale: 0.95 } : {}}
            className={`aspect-square rounded-xl flex items-center justify-center text-3xl transition-all relative ${
              selectedVibe === vibe
                ? 'bg-gradient-to-br from-pink-500 to-rose-500 shadow-lg shadow-pink-500/50'
                : canUpdate
                ? 'bg-white/10 hover:bg-white/20 border border-white/20'
                : 'bg-white/5 border border-white/10 cursor-not-allowed opacity-50'
            }`}
          >
            {vibe}
            {selectedVibe === vibe && (
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                className="absolute -top-1 -right-1 w-5 h-5 bg-green-500 rounded-full flex items-center justify-center"
              >
                <Check className="w-3 h-3 text-white" />
              </motion.div>
            )}
          </motion.button>
        ))}
      </div>

      {/* Save button */}
      {canUpdate && selectedVibe && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <Button
            onClick={handleSave}
            disabled={loading}
            className="w-full bg-gradient-to-r from-pink-500 to-rose-500 hover:from-pink-600 hover:to-rose-600 text-white shadow-lg shadow-pink-500/50"
          >
            {loading ? 'Saving...' : 'Save Vibe'}
          </Button>
        </motion.div>
      )}
    </div>
  );
}
