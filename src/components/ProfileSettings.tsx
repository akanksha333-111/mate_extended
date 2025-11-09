import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { User, Camera, MapPin, Calendar, Tag, Sparkles, Save, ArrowLeft, Stars, Clock } from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Textarea } from './ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { toast } from 'sonner@2.0.3';
import { projectId } from '../utils/supabase/info';
import { getZodiacSign, generateBirthChart, zodiacData, type ZodiacSign, type BirthChart } from '../utils/astrology';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface ProfileSettingsProps {
  user: any;
  onBack?: () => void;
}

const availableTags = [
  '🍕 Food Lover', '🎵 Music', '🎨 Art', '📚 Reading', '🎬 Movies', '✈️ Travel',
  '🏃 Fitness', '🎮 Gaming', '📸 Photography', '🧘 Yoga', '🎭 Theater', '🌱 Nature',
  '💻 Tech', '🍳 Cooking', '🐕 Pets', '🏖️ Beach', '⛰️ Mountains', '🎪 Adventure'
];

export function ProfileSettings({ user, onBack }: ProfileSettingsProps) {
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    place: '',
    birthdate: '',
    birthTime: '',
    birthLocation: '',
    about: '',
    tags: [] as string[],
    occupation: '',
    education: '',
    height: '',
    drinking: 'Socially',
    smoking: 'No',
    exercise: 'Sometimes',
    pets: 'Love them',
    photo: '',
  });
  const [zodiacSign, setZodiacSign] = useState<ZodiacSign | null>(null);
  const [birthChart, setBirthChart] = useState<BirthChart | null>(null);
  const [showAstrology, setShowAstrology] = useState(false);

  useEffect(() => {
    fetchProfile();
  }, []);

  useEffect(() => {
    if (formData.birthdate) {
      const sign = getZodiacSign(formData.birthdate);
      setZodiacSign(sign);
      
      if (formData.birthTime || formData.birthLocation) {
        const chart = generateBirthChart(
          formData.birthdate,
          formData.birthTime,
          formData.birthLocation
        );
        setBirthChart(chart);
      }
    }
  }, [formData.birthdate, formData.birthTime, formData.birthLocation]);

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

      if (!data.error && data.profile) {
        setFormData({
          name: data.profile.name || '',
          place: data.profile.place || '',
          birthdate: data.profile.birthdate || '',
          birthTime: data.profile.birthTime || '',
          birthLocation: data.profile.birthLocation || '',
          about: data.profile.about || '',
          tags: data.profile.tags || [],
          occupation: data.profile.occupation || '',
          education: data.profile.education || '',
          height: data.profile.height || '',
          drinking: data.profile.drinking || 'Socially',
          smoking: data.profile.smoking || 'No',
          exercise: data.profile.exercise || 'Sometimes',
          pets: data.profile.pets || 'Love them',
          photo: data.profile.photo || '',
        });
        if (data.profile.birthTime || data.profile.birthLocation) {
          setShowAstrology(true);
        }
      }
      setLoading(false);
    } catch (error) {
      console.error('Failed to fetch profile:', error);
      setLoading(false);
    }
  };

  const handleTagToggle = (tag: string) => {
    if (formData.tags.includes(tag)) {
      setFormData({ ...formData, tags: formData.tags.filter(t => t !== tag) });
    } else if (formData.tags.length < 6) {
      setFormData({ ...formData, tags: [...formData.tags, tag] });
    } else {
      toast.error('You can select up to 6 tags');
    }
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.name || !formData.place || !formData.birthdate) {
      toast.error('Please fill in all required fields');
      return;
    }

    if (formData.tags.length === 0) {
      toast.error('Please select at least one interest tag');
      return;
    }

    setSaving(true);

    try {
      const response = await fetch(
        `https://${projectId}.supabase.co/functions/v1/make-server-fa37b4ac/profile/update`,
        {
          method: 'PUT',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${user.accessToken}`,
          },
          body: JSON.stringify({
            ...formData,
            zodiacSign,
            birthChart,
          }),
        }
      );

      const data = await response.json();

      if (data.error) {
        toast.error(data.error);
      } else {
        toast.success('Profile updated successfully!');
      }
    } catch (error) {
      toast.error('Failed to update profile');
    } finally {
      setSaving(false);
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

  return (
    <div className="h-full bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 overflow-y-auto">
      {/* Header */}
      <div className="sticky top-0 z-50 bg-slate-900/80 backdrop-blur-xl border-b border-slate-800/50 px-4 py-3">
        <div className="flex items-center gap-4">
          {onBack && (
            <button
              onClick={onBack}
              className="w-10 h-10 rounded-xl bg-slate-800/50 hover:bg-slate-800/70 flex items-center justify-center transition-all"
            >
              <ArrowLeft className="w-5 h-5 text-white" />
            </button>
          )}
          <h1 className="text-xl text-white">Edit Profile</h1>
        </div>
      </div>

      {/* Content */}
      <div className="px-6 py-6 max-w-3xl mx-auto">
        <form onSubmit={handleSave} className="space-y-6">
          {/* Profile Photo */}
          <div className="bg-slate-800/30 rounded-2xl p-6 border border-slate-700/50 space-y-4">
            <h2 className="text-white flex items-center gap-2">
              <Camera className="w-5 h-5 text-pink-400" />
              Profile Photo
            </h2>
            <div className="flex items-center gap-6">
              <div className="w-32 h-32 rounded-2xl overflow-hidden bg-slate-800/50 border-2 border-slate-700/50">
                {formData.photo ? (
                  <ImageWithFallback src={formData.photo} alt="Profile" className="w-full h-full object-cover" />
                ) : (
                  <div className="w-full h-full flex items-center justify-center">
                    <Camera className="w-8 h-8 text-slate-500" />
                  </div>
                )}
              </div>
              <Button type="button" variant="outline" className="bg-slate-800/50 border-slate-700/50 text-white hover:bg-slate-800/70">
                <Camera className="w-4 h-4 mr-2" />
                Change Photo
              </Button>
            </div>
          </div>

          {/* Basic Info */}
          <div className="bg-slate-800/30 rounded-2xl p-6 border border-slate-700/50 space-y-4">
            <h2 className="text-white flex items-center gap-2">
              <User className="w-5 h-5 text-pink-400" />
              Basic Information
            </h2>

            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="name" className="text-white">Name *</Label>
                <Input
                  id="name"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="bg-slate-800/50 border-slate-700/50 text-white"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="place" className="text-white">Location *</Label>
                <Input
                  id="place"
                  value={formData.place}
                  onChange={(e) => setFormData({ ...formData, place: e.target.value })}
                  className="bg-slate-800/50 border-slate-700/50 text-white"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="occupation" className="text-white">Occupation</Label>
                  <Input
                    id="occupation"
                    value={formData.occupation}
                    onChange={(e) => setFormData({ ...formData, occupation: e.target.value })}
                    className="bg-slate-800/50 border-slate-700/50 text-white"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="education" className="text-white">Education</Label>
                  <Input
                    id="education"
                    value={formData.education}
                    onChange={(e) => setFormData({ ...formData, education: e.target.value })}
                    className="bg-slate-800/50 border-slate-700/50 text-white"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="height" className="text-white">Height</Label>
                <Input
                  id="height"
                  placeholder="e.g., 5'8&quot;"
                  value={formData.height}
                  onChange={(e) => setFormData({ ...formData, height: e.target.value })}
                  className="bg-slate-800/50 border-slate-700/50 text-white"
                />
              </div>
            </div>
          </div>

          {/* Astrology */}
          <div className="bg-slate-800/30 rounded-2xl p-6 border border-slate-700/50 space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-white flex items-center gap-2">
                <Stars className="w-5 h-5 text-purple-400" />
                Astrological Profile
              </h2>
              <Button
                type="button"
                variant="ghost"
                size="sm"
                onClick={() => setShowAstrology(!showAstrology)}
                className="text-purple-300 hover:text-purple-100"
              >
                {showAstrology ? 'Hide' : 'Show'}
              </Button>
            </div>

            {zodiacSign && (
              <div className="flex items-center gap-2 text-purple-300 bg-purple-500/20 border border-purple-400/30 rounded-lg px-3 py-2">
                <span>Your Sun Sign: {zodiacData[zodiacSign].emoji} {zodiacSign}</span>
              </div>
            )}

            {showAstrology && (
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="birthTime" className="text-white">Birth Time</Label>
                    <Input
                      id="birthTime"
                      type="time"
                      value={formData.birthTime}
                      onChange={(e) => setFormData({ ...formData, birthTime: e.target.value })}
                      className="bg-slate-800/50 border-slate-700/50 text-white"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="birthLocation" className="text-white">Birth Location</Label>
                    <Input
                      id="birthLocation"
                      placeholder="City, Country"
                      value={formData.birthLocation}
                      onChange={(e) => setFormData({ ...formData, birthLocation: e.target.value })}
                      className="bg-slate-800/50 border-slate-700/50 text-white"
                    />
                  </div>
                </div>

                {birthChart && (
                  <div className="p-4 bg-black/30 rounded-lg border border-purple-400/20">
                    <h4 className="text-white mb-3 flex items-center gap-2">
                      <Sparkles className="w-4 h-4 text-purple-400" />
                      Your Birth Chart
                    </h4>
                    <div className="grid grid-cols-3 gap-3">
                      <div className="text-center p-2 bg-purple-500/20 rounded-lg border border-purple-400/30">
                        <div className="text-2xl mb-1">{zodiacData[birthChart.sun].emoji}</div>
                        <div className="text-xs text-purple-200">Sun: {birthChart.sun}</div>
                      </div>
                      <div className="text-center p-2 bg-purple-500/20 rounded-lg border border-purple-400/30">
                        <div className="text-2xl mb-1">{zodiacData[birthChart.moon].emoji}</div>
                        <div className="text-xs text-purple-200">Moon: {birthChart.moon}</div>
                      </div>
                      <div className="text-center p-2 bg-purple-500/20 rounded-lg border border-purple-400/30">
                        <div className="text-2xl mb-1">{zodiacData[birthChart.rising].emoji}</div>
                        <div className="text-xs text-purple-200">Rising: {birthChart.rising}</div>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Lifestyle */}
          <div className="bg-slate-800/30 rounded-2xl p-6 border border-slate-700/50 space-y-4">
            <h2 className="text-white">Lifestyle</h2>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label className="text-white">Drinking</Label>
                <Select value={formData.drinking} onValueChange={(value) => setFormData({ ...formData, drinking: value })}>
                  <SelectTrigger className="bg-slate-800/50 border-slate-700/50 text-white">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="No">No</SelectItem>
                    <SelectItem value="Socially">Socially</SelectItem>
                    <SelectItem value="Regularly">Regularly</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label className="text-white">Smoking</Label>
                <Select value={formData.smoking} onValueChange={(value) => setFormData({ ...formData, smoking: value })}>
                  <SelectTrigger className="bg-slate-800/50 border-slate-700/50 text-white">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="No">No</SelectItem>
                    <SelectItem value="Sometimes">Sometimes</SelectItem>
                    <SelectItem value="Yes">Yes</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label className="text-white">Exercise</Label>
                <Select value={formData.exercise} onValueChange={(value) => setFormData({ ...formData, exercise: value })}>
                  <SelectTrigger className="bg-slate-800/50 border-slate-700/50 text-white">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Never">Never</SelectItem>
                    <SelectItem value="Sometimes">Sometimes</SelectItem>
                    <SelectItem value="Active">Active</SelectItem>
                    <SelectItem value="Very Active">Very Active</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label className="text-white">Pets</Label>
                <Select value={formData.pets} onValueChange={(value) => setFormData({ ...formData, pets: value })}>
                  <SelectTrigger className="bg-slate-800/50 border-slate-700/50 text-white">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Love them">Love them</SelectItem>
                    <SelectItem value="Have some">Have some</SelectItem>
                    <SelectItem value="Don't have">Don't have</SelectItem>
                    <SelectItem value="Allergic">Allergic</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </div>

          {/* Interests */}
          <div className="bg-slate-800/30 rounded-2xl p-6 border border-slate-700/50 space-y-4">
            <h2 className="text-white flex items-center gap-2">
              <Tag className="w-5 h-5 text-pink-400" />
              Your Interests (Up to 6)
            </h2>
            <div className="flex flex-wrap gap-2">
              {availableTags.map((tag) => (
                <button
                  key={tag}
                  type="button"
                  onClick={() => handleTagToggle(tag)}
                  className={`px-4 py-2 rounded-full text-sm transition-all ${
                    formData.tags.includes(tag)
                      ? 'bg-gradient-to-r from-pink-500 to-rose-500 text-white shadow-lg shadow-pink-500/30'
                      : 'bg-slate-800/50 text-slate-300 hover:bg-slate-800/70 border border-slate-700/50'
                  }`}
                >
                  {tag}
                </button>
              ))}
            </div>
            <p className="text-sm text-slate-400">Selected: {formData.tags.length}/6</p>
          </div>

          {/* About */}
          <div className="bg-slate-800/30 rounded-2xl p-6 border border-slate-700/50 space-y-4">
            <h2 className="text-white">About You</h2>
            <Textarea
              value={formData.about}
              onChange={(e) => setFormData({ ...formData, about: e.target.value })}
              placeholder="Tell people about yourself..."
              className="bg-slate-800/50 border-slate-700/50 text-white min-h-32"
            />
          </div>

          {/* Save Button */}
          <Button
            type="submit"
            disabled={saving}
            className="w-full bg-gradient-to-r from-pink-500 to-rose-500 hover:from-pink-600 hover:to-rose-600 text-white shadow-lg shadow-pink-500/50"
          >
            {saving ? (
              <span className="flex items-center gap-2">
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                >
                  <Sparkles className="w-5 h-5" />
                </motion.div>
                Saving...
              </span>
            ) : (
              <>
                <Save className="w-5 h-5 mr-2" />
                Save Changes
              </>
            )}
          </Button>
        </form>

        <div className="h-12" />
      </div>
    </div>
  );
}
