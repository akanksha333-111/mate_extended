import { useState, useEffect, useRef } from 'react';
import { motion } from 'motion/react';
import { Upload, Calendar, MapPin, User, Heart, Tag, Sparkles, Stars, Clock } from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Textarea } from './ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { toast } from 'sonner';
import { projectId, publicAnonKey } from '../utils/supabase/info';
import { getZodiacSign, generateBirthChart, zodiacData, type ZodiacSign, type BirthChart } from '../utils/astrology';
import DatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';

interface PersonalDetailsProps {
  user: any;
  surveyData: any;
  onComplete: () => void;
}

const availableTags = [
  '🍕 Food Lover', '🎵 Music', '🎨 Art', '📚 Reading', '🎬 Movies', '✈️ Travel',
  '🏃 Fitness', '🎮 Gaming', '📸 Photography', '🧘 Yoga', '🎭 Theater', '🌱 Nature',
  '💻 Tech', '🍳 Cooking', '🐕 Pets', '🏖️ Beach', '⛰️ Mountains', '🎪 Adventure'
];

export function PersonalDetails({ user, surveyData, onComplete }: PersonalDetailsProps) {
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    place: '',
    birthdate: '',
    birthTime: '',
    birthLocation: '',
    gender: '',
    genderPreference: '',
    about: '',
    tags: [] as string[],
    photo: '',
  });
  const [zodiacSign, setZodiacSign] = useState<ZodiacSign | null>(null);
  const [birthChart, setBirthChart] = useState<BirthChart | null>(null);
  const [showAstrology, setShowAstrology] = useState(false);

  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const dateInputRef = useRef<HTMLInputElement | null>(null);

  const handleFileSelect = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      toast.error('Please upload an image file');
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      toast.error('File is too large. Max 5MB');
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      setFormData({ ...formData, photo: reader.result as string });
    };
    reader.readAsDataURL(file);
  };

  // helpers to convert between Date and yyyy-mm-dd
  const toDate = (s: string) => (s ? new Date(s) : null);
  const toYYYYMMDD = (d: Date | null) => {
    if (!d) return '';
    const iso = d.toISOString();
    return iso.split('T')[0];
  };

  // compute max date for 18+
  const maxBirthDate = new Date();
  maxBirthDate.setFullYear(maxBirthDate.getFullYear() - 18);

  const openDatePicker = () => {
    const el = dateInputRef.current as any;
    if (!el) return;
    if (typeof el.showPicker === 'function') {
      try { el.showPicker(); } catch { el.focus(); }
    } else {
      el.focus();
    }
  };

  useEffect(() => {
    if (formData.birthdate) {
      const sign = getZodiacSign(formData.birthdate);
      setZodiacSign(sign);
      
      // Generate birth chart if we have enough info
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

  const handleTagToggle = (tag: string) => {
    if (formData.tags.includes(tag)) {
      setFormData({ ...formData, tags: formData.tags.filter(t => t !== tag) });
    } else if (formData.tags.length < 6) {
      setFormData({ ...formData, tags: [...formData.tags, tag] });
    } else {
      toast.error('You can select up to 6 tags');
    }
  };

  const validateAge = (birthdate: string) => {
    const today = new Date();
    const birth = new Date(birthdate);
    const age = today.getFullYear() - birth.getFullYear();
    const monthDiff = today.getMonth() - birth.getMonth();
    
    if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birth.getDate())) {
      return age - 1;
    }
    return age;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Validation
    if (!formData.name || !formData.place || !formData.birthdate || !formData.gender || !formData.genderPreference) {
      toast.error('Please fill in all required fields');
      return;
    }

    const age = validateAge(formData.birthdate);
    if (age < 18) {
      toast.error('You must be at least 18 years old');
      return;
    }

    if (formData.tags.length === 0) {
      toast.error('Please select at least one interest tag');
      return;
    }

    setLoading(true);

    try {
      const response = await fetch(
        `https://${projectId}.supabase.co/functions/v1/make-server-fa37b4ac/profile/complete`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${user.accessToken}`,
          },
          body: JSON.stringify({
            ...formData,
            age,
            surveyData,
            zodiacSign,
            birthChart,
          }),
        }
      );

      const data = await response.json();

      if (data.error) {
        toast.error(data.error);
        setLoading(false);
        return;
      }

      toast.success('Profile created!');
      onComplete();
    } catch (error) {
      toast.error('Failed to create profile');
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen w-full bg-gradient-to-br from-purple-950 via-pink-950 to-rose-950 p-8 overflow-y-auto">
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="max-w-3xl mx-auto"
      >
        {/* Header */}
        <div className="text-center mb-8">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2, type: 'spring' }}
            className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-pink-400 to-rose-500 rounded-2xl mb-4 shadow-lg shadow-pink-500/50"
          >
            <Sparkles className="w-8 h-8 text-white" />
          </motion.div>
          <h1 className="text-4xl text-white mb-2">Tell Us About You</h1>
          <p className="text-pink-200">Let's create your magical profile</p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="bg-black/40 backdrop-blur-xl rounded-2xl p-8 shadow-2xl border border-white/10 space-y-6">
            {/* Photo upload */}
            <div className="space-y-2">
              <Label className="text-white">Your Photo</Label>
              <div className="flex items-center gap-6">
                <div className="w-32 h-32 rounded-2xl overflow-hidden bg-white/10 border-2 border-dashed border-white/20 flex items-center justify-center relative">
                  {formData.photo ? (
                    <img src={formData.photo} alt="Profile" className="w-full h-full object-cover" />
                  ) : (
                    <Upload className="w-8 h-8 text-pink-300" />
                  )}
                  {formData.photo && (
                    <button
                      type="button"
                      onClick={() => setFormData({ ...formData, photo: '' })}
                      className="absolute top-1 right-1 bg-black/50 text-white rounded-md px-2 py-1 text-xs"
                    >
                      Remove
                    </button>
                  )}
                </div>
                <div className="flex-1">
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={handleFileChange}
                  />
                  <Button type="button" variant="outline" className="bg-white/10 border-white/20 text-white hover:bg-white/20" onClick={handleFileSelect}>
                    <Upload className="w-4 h-4 mr-2" />
                    Upload Photo
                  </Button>
                  <p className="text-sm text-pink-200/60 mt-2">JPG, PNG up to 5MB</p>
                </div>
              </div>
            </div>

            {/* Name */}
            <div className="space-y-2">
              <Label htmlFor="name" className="text-white">Name *</Label>
              <div className="relative">
                <User className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-pink-300" />
                <Input
                  id="name"
                  type="text"
                  placeholder="Your name"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="pl-10 bg-white/10 border-white/20 text-white placeholder:text-pink-300/50 focus:border-pink-400"
                />
              </div>
            </div>

            {/* Place */}
            <div className="space-y-2">
              <Label htmlFor="place" className="text-white">Location *</Label>
              <div className="relative">
                <MapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-pink-300" />
                <Input
                  id="place"
                  type="text"
                  placeholder="City, Country"
                  value={formData.place}
                  onChange={(e) => setFormData({ ...formData, place: e.target.value })}
                  className="pl-10 bg-white/10 border-white/20 text-white placeholder:text-pink-300/50 focus:border-pink-400"
                />
              </div>
            </div>

            {/* Birthdate */}
            <div className="space-y-2">
              <Label htmlFor="birthdate" className="text-white">Birth Date * (Must be 18+)</Label>
              <div className="relative">
                <Calendar className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-pink-300" />
                <div className="relative">
                  <DatePicker
                    selected={toDate(formData.birthdate)}
                    onChange={(date: Date | null) => setFormData({ ...formData, birthdate: toYYYYMMDD(date) })}
                    maxDate={maxBirthDate}
                    showYearDropdown
                    dropdownMode="select"
                    className="pl-10 pr-10 bg-white/10 border-white/20 text-white placeholder:text-pink-300/50 focus:border-pink-400 w-full"
                    placeholderText="Select your birth date"
                    dateFormat="yyyy-MM-dd"
                  />
                </div>
              </div>
              {zodiacSign && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex items-center gap-2 text-pink-300 bg-purple-500/20 border border-purple-400/30 rounded-lg px-3 py-2"
                >
                  <Stars className="w-4 h-4" />
                  <span className="text-sm">Your Sun Sign: {zodiacData[zodiacSign].emoji} {zodiacSign} - {zodiacData[zodiacSign].dates}</span>
                </motion.div>
              )}
            </div>

            {/* Astrology Section - Optional */}
            {zodiacSign && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                className="space-y-4 border-t border-white/10 pt-6"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Stars className="w-5 h-5 text-purple-400" />
                    <Label className="text-white">Astrological Profile (Optional)</Label>
                  </div>
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    onClick={() => setShowAstrology(!showAstrology)}
                    className="text-purple-300 hover:text-purple-100"
                  >
                    {showAstrology ? 'Hide' : 'Add for better matches'}
                  </Button>
                </div>
                
                {showAstrology && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="grid grid-cols-1 md:grid-cols-2 gap-4 bg-purple-500/10 rounded-xl p-4 border border-purple-400/20"
                  >
                    <div className="space-y-2">
                      <Label htmlFor="birthTime" className="text-white flex items-center gap-2">
                        <Clock className="w-4 h-4 text-purple-300" />
                        Birth Time
                      </Label>
                      <Input
                        id="birthTime"
                        type="time"
                        value={formData.birthTime}
                        onChange={(e) => setFormData({ ...formData, birthTime: e.target.value })}
                        className="bg-white/10 border-white/20 text-white focus:border-purple-400"
                      />
                      <p className="text-xs text-purple-200/60">For accurate Moon & Rising signs</p>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="birthLocation" className="text-white flex items-center gap-2">
                        <MapPin className="w-4 h-4 text-purple-300" />
                        Birth Location
                      </Label>
                      <Input
                        id="birthLocation"
                        type="text"
                        placeholder="City, Country"
                        value={formData.birthLocation}
                        onChange={(e) => setFormData({ ...formData, birthLocation: e.target.value })}
                        className="bg-white/10 border-white/20 text-white placeholder:text-purple-300/50 focus:border-purple-400"
                      />
                      <p className="text-xs text-purple-200/60">For precise Rising sign</p>
                    </div>
                    
                    {birthChart && (
                      <div className="col-span-2 mt-2 p-4 bg-black/30 rounded-lg border border-purple-400/20">
                        <h4 className="text-white mb-3 flex items-center gap-2">
                          <Sparkles className="w-4 h-4 text-purple-400" />
                          Your Birth Chart Preview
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
                        <p className="text-xs text-purple-200/60 mt-2 text-center">This will be shown on your profile and used for compatibility matching</p>
                      </div>
                    )}
                  </motion.div>
                )}
              </motion.div>
            )}

            {/* Gender */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <Label className="text-white">Gender *</Label>
                <Select value={formData.gender} onValueChange={(value: string) => setFormData({ ...formData, gender: value })}>
                  <SelectTrigger className="bg-white/10 border-white/20 text-white">
                    <SelectValue placeholder="Select gender" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="male">Male</SelectItem>
                    <SelectItem value="female">Female</SelectItem>
                    <SelectItem value="non-binary">Non-binary</SelectItem>
                    <SelectItem value="other">Other</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label className="text-white">Interested In *</Label>
                <Select value={formData.genderPreference} onValueChange={(value: string) => setFormData({ ...formData, genderPreference: value })}>
                  <SelectTrigger className="bg-white/10 border-white/20 text-white">
                    <SelectValue placeholder="Select preference" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="male">Men</SelectItem>
                    <SelectItem value="female">Women</SelectItem>
                    <SelectItem value="non-binary">Non-binary</SelectItem>
                    <SelectItem value="everyone">Everyone</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            {/* Tags */}
            <div className="space-y-3">
              <Label className="text-white">Your Interests (Select up to 6) *</Label>
              <div className="flex flex-wrap gap-2">
                {availableTags.map((tag) => (
                  <button
                    key={tag}
                    type="button"
                    onClick={() => handleTagToggle(tag)}
                    className={`px-4 py-2 rounded-full text-sm transition-all ${
                      formData.tags.includes(tag)
                        ? 'bg-gradient-to-r from-pink-500 to-rose-500 text-white shadow-lg shadow-pink-500/30'
                        : 'bg-white/10 text-pink-200 hover:bg-white/20 border border-white/20'
                    }`}
                  >
                    {tag}
                  </button>
                ))}
              </div>
              <p className="text-sm text-pink-200/60">Selected: {formData.tags.length}/6</p>
            </div>

            {/* About */}
            <div className="space-y-2">
              <Label htmlFor="about" className="text-white">About You</Label>
              <Textarea
                id="about"
                placeholder="Tell us something interesting about yourself..."
                value={formData.about}
                onChange={(e) => setFormData({ ...formData, about: e.target.value })}
                className="bg-white/10 border-white/20 text-white placeholder:text-pink-300/50 focus:border-pink-400 min-h-32"
              />
            </div>

            {/* Submit */}
            <Button
              type="submit"
              disabled={loading}
              className="w-full bg-gradient-to-r from-pink-500 to-rose-500 hover:from-pink-600 hover:to-rose-600 text-white shadow-lg shadow-pink-500/50"
            >
              {loading ? (
                <span className="flex items-center gap-2">
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                  >
                    <Sparkles className="w-5 h-5" />
                  </motion.div>
                  Wizards making up your magical profile...
                </span>
              ) : (
                'Create My Profile'
              )}
            </Button>
          </div>
        </form>
      </motion.div>
    </div>
  );
}
