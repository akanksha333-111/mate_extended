import { useState } from 'react';
import { motion } from 'motion/react';
import { X, MapPin, Calendar, Heart, Briefcase, GraduationCap, Wine } from 'lucide-react';
import { Slider } from './ui/slider';
import { Switch } from './ui/switch';
import { Button } from './ui/button';
import { Badge } from './ui/badge';

interface AdvancedFiltersProps {
  onClose: () => void;
  onApply: (filters: FilterSettings) => void;
  currentFilters: FilterSettings;
}

export interface FilterSettings {
  distance: number;
  ageRange: [number, number];
  lookingFor: string[];
  interests: string[];
  lifestyle: {
    smoking: string;
    drinking: string;
    exercise: string;
  };
  education: string[];
  occupation: string[];
  height: [number, number];
  verified: boolean;
  hasPhotos: boolean;
  recentlyActive: boolean;
}

const interestOptions = [
  '🎨 Art', '✈️ Travel', '📚 Reading', '🎵 Music', '🎮 Gaming',
  '🏋️ Fitness', '🍳 Cooking', '📸 Photography', '🎬 Movies', '🎭 Theater',
  '⚽ Sports', '🧘 Yoga', '🎸 Live Music', '🌿 Nature', '🍷 Wine'
];

const lookingForOptions = ['Relationship', 'Something Casual', 'New Friends', 'Not Sure'];

const lifestyleOptions = {
  smoking: ['Non-smoker', 'Social smoker', 'Smoker', 'Any'],
  drinking: ['Non-drinker', 'Social drinker', 'Regular drinker', 'Any'],
  exercise: ['Active', 'Sometimes', 'Rarely', 'Any'],
};

export function AdvancedFilters({ onClose, onApply, currentFilters }: AdvancedFiltersProps) {
  const [filters, setFilters] = useState<FilterSettings>(currentFilters);

  const handleApply = () => {
    onApply(filters);
    onClose();
  };

  const handleReset = () => {
    setFilters({
      distance: 50,
      ageRange: [18, 99],
      lookingFor: [],
      interests: [],
      lifestyle: {
        smoking: 'Any',
        drinking: 'Any',
        exercise: 'Any',
      },
      education: [],
      occupation: [],
      height: [140, 220],
      verified: false,
      hasPhotos: false,
      recentlyActive: false,
    });
  };

  const toggleInterest = (interest: string) => {
    setFilters(prev => ({
      ...prev,
      interests: prev.interests.includes(interest)
        ? prev.interests.filter(i => i !== interest)
        : [...prev.interests, interest]
    }));
  };

  const toggleLookingFor = (option: string) => {
    setFilters(prev => ({
      ...prev,
      lookingFor: prev.lookingFor.includes(option)
        ? prev.lookingFor.filter(o => o !== option)
        : [...prev.lookingFor, option]
    }));
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 bg-black/80 backdrop-blur-md z-50 flex items-end md:items-center justify-center p-4"
    >
      <motion.div
        initial={{ y: '100%', opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        exit={{ y: '100%', opacity: 0 }}
        transition={{ type: 'spring', damping: 30, stiffness: 300 }}
        className="bg-gradient-to-br from-purple-950 via-pink-950 to-rose-950 rounded-3xl max-w-2xl w-full max-h-[90vh] overflow-hidden border border-white/10 shadow-2xl"
      >
        {/* Header */}
        <div className="p-6 border-b border-white/10 flex items-center justify-between bg-black/20">
          <h2 className="text-2xl text-white">Filters</h2>
          <button
            onClick={onClose}
            className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-white/20 transition-all"
          >
            <X className="w-5 h-5 text-white" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 overflow-y-auto max-h-[calc(90vh-140px)] space-y-6">
          {/* Distance */}
          <div>
            <div className="flex items-center gap-2 mb-3">
              <MapPin className="w-5 h-5 text-pink-400" />
              <label className="text-white">Distance: {filters.distance} km</label>
            </div>
            <Slider
              value={[filters.distance]}
              onValueChange={(value) => setFilters(prev => ({ ...prev, distance: value[0] }))}
              min={1}
              max={100}
              step={1}
              className="w-full"
            />
          </div>

          {/* Age Range */}
          <div>
            <div className="flex items-center gap-2 mb-3">
              <Calendar className="w-5 h-5 text-pink-400" />
              <label className="text-white">
                Age: {filters.ageRange[0]} - {filters.ageRange[1]}
              </label>
            </div>
            <Slider
              value={filters.ageRange}
              onValueChange={(value) => setFilters(prev => ({ ...prev, ageRange: value as [number, number] }))}
              min={18}
              max={99}
              step={1}
              className="w-full"
            />
          </div>

          {/* Looking For */}
          <div>
            <div className="flex items-center gap-2 mb-3">
              <Heart className="w-5 h-5 text-pink-400" />
              <label className="text-white">Looking For</label>
            </div>
            <div className="flex flex-wrap gap-2">
              {lookingForOptions.map((option) => (
                <Badge
                  key={option}
                  onClick={() => toggleLookingFor(option)}
                  className={`cursor-pointer transition-all ${
                    filters.lookingFor.includes(option)
                      ? 'bg-gradient-to-r from-pink-500 to-rose-500 text-white'
                      : 'bg-white/10 text-white hover:bg-white/20'
                  }`}
                >
                  {option}
                </Badge>
              ))}
            </div>
          </div>

          {/* Interests */}
          <div>
            <div className="flex items-center gap-2 mb-3">
              <Heart className="w-5 h-5 text-pink-400" />
              <label className="text-white">Interests</label>
            </div>
            <div className="flex flex-wrap gap-2">
              {interestOptions.map((interest) => (
                <Badge
                  key={interest}
                  onClick={() => toggleInterest(interest)}
                  className={`cursor-pointer transition-all ${
                    filters.interests.includes(interest)
                      ? 'bg-gradient-to-r from-pink-500 to-rose-500 text-white'
                      : 'bg-white/10 text-white hover:bg-white/20'
                  }`}
                >
                  {interest}
                </Badge>
              ))}
            </div>
          </div>

          {/* Lifestyle */}
          <div>
            <div className="flex items-center gap-2 mb-3">
              <Wine className="w-5 h-5 text-pink-400" />
              <label className="text-white">Lifestyle</label>
            </div>
            <div className="space-y-3">
              {Object.entries(lifestyleOptions).map(([key, options]) => (
                <div key={key}>
                  <p className="text-pink-200 text-sm mb-2 capitalize">{key}</p>
                  <div className="flex flex-wrap gap-2">
                    {options.map((option) => (
                      <Badge
                        key={option}
                        onClick={() =>
                          setFilters(prev => ({
                            ...prev,
                            lifestyle: { ...prev.lifestyle, [key]: option }
                          }))
                        }
                        className={`cursor-pointer transition-all ${
                          filters.lifestyle[key as keyof typeof filters.lifestyle] === option
                            ? 'bg-gradient-to-r from-pink-500 to-rose-500 text-white'
                            : 'bg-white/10 text-white hover:bg-white/20'
                        }`}
                      >
                        {option}
                      </Badge>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Quick Filters */}
          <div className="space-y-3 pt-4 border-t border-white/10">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="text-white">Verified profiles only</span>
              </div>
              <Switch
                checked={filters.verified}
                onCheckedChange={(checked) => setFilters(prev => ({ ...prev, verified: checked }))}
              />
            </div>
            <div className="flex items-center justify-between">
              <span className="text-white">Must have photos</span>
              <Switch
                checked={filters.hasPhotos}
                onCheckedChange={(checked) => setFilters(prev => ({ ...prev, hasPhotos: checked }))}
              />
            </div>
            <div className="flex items-center justify-between">
              <span className="text-white">Recently active</span>
              <Switch
                checked={filters.recentlyActive}
                onCheckedChange={(checked) => setFilters(prev => ({ ...prev, recentlyActive: checked }))}
              />
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="p-6 border-t border-white/10 flex gap-3 bg-black/20">
          <Button
            onClick={handleReset}
            variant="outline"
            className="flex-1 border-white/20 text-white hover:bg-white/10"
          >
            Reset
          </Button>
          <Button
            onClick={handleApply}
            className="flex-1 bg-gradient-to-r from-pink-500 to-rose-500 hover:from-pink-600 hover:to-rose-600"
          >
            Apply Filters
          </Button>
        </div>
      </motion.div>
    </motion.div>
  );
}
