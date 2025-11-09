import { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowLeft, Heart, X, MapPin, Briefcase, GraduationCap, Ruler, Wine, Cigarette, Users, Home, Star, Video, Volume2, Share2, Flag, MessageCircle, Sparkles } from 'lucide-react';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Separator } from './ui/separator';
import { CompatibilityScore } from './CompatibilityScore';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { calculateCompatibility, zodiacData, type ZodiacSign } from '../utils/astrology';

interface ProfileViewProps {
  profile: any;
  onBack: () => void;
  onLike?: () => void;
  onPass?: () => void;
  onMessage?: () => void;
  currentUser?: any;
  showActions?: boolean;
}

export function ProfileView({ profile, onBack, onLike, onPass, onMessage, currentUser, showActions = true }: ProfileViewProps) {
  const [currentPhotoIndex, setCurrentPhotoIndex] = useState(0);
  const [showFullBio, setShowFullBio] = useState(false);

  const photos = profile.photos || [profile.photo];
  
  // Calculate astrological compatibility if both users have zodiac signs
  const astroCompatibility = currentUser?.zodiacSign && profile.zodiacSign 
    ? calculateCompatibility(currentUser.zodiacSign as ZodiacSign, profile.zodiacSign as ZodiacSign)
    : null;
  
  const profileSections = [
    {
      title: 'About',
      icon: Heart,
      content: profile.about || profile.bio || 'No bio yet',
    },
    ...(profile.zodiacSign || profile.birthChart ? [{
      title: 'Astrological Profile',
      icon: Star,
      astrology: true,
    }] : []),
    {
      title: 'Interests',
      icon: Sparkles,
      content: profile.tags || profile.interests || [],
    },
    {
      title: 'Basics',
      icon: Users,
      items: [
        { label: 'Age', value: profile.age, icon: Users },
        { label: 'Height', value: profile.height || '5\'8"', icon: Ruler },
        { label: 'Location', value: profile.place || profile.location, icon: MapPin },
        { label: 'Occupation', value: profile.occupation || 'Not specified', icon: Briefcase },
        { label: 'Education', value: profile.education || 'Not specified', icon: GraduationCap },
      ],
    },
    {
      title: 'Lifestyle',
      icon: Wine,
      items: [
        { label: 'Drinking', value: profile.drinking || 'Socially', icon: Wine },
        { label: 'Smoking', value: profile.smoking || 'No', icon: Cigarette },
        { label: 'Exercise', value: profile.exercise || 'Sometimes', icon: Heart },
        { label: 'Pets', value: profile.pets || 'Love them', icon: Home },
      ],
    },
  ];

  if (profile.personalityTraits && profile.personalityTraits.length > 0) {
    profileSections.push({
      title: 'Personality',
      icon: Star,
      content: profile.personalityTraits,
    });
  }

  return (
    <div className="h-full bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 overflow-y-auto">
      {/* Header */}
      <div className="sticky top-0 z-50 bg-slate-900/80 backdrop-blur-xl border-b border-slate-800/50 px-4 py-3">
        <div className="flex items-center justify-between">
          <button
            onClick={onBack}
            className="w-10 h-10 rounded-xl bg-slate-800/50 hover:bg-slate-800/70 flex items-center justify-center transition-all"
          >
            <ArrowLeft className="w-5 h-5 text-white" />
          </button>
          
          <div className="flex items-center gap-2">
            <button className="w-10 h-10 rounded-xl bg-slate-800/50 hover:bg-slate-800/70 flex items-center justify-center transition-all">
              <Share2 className="w-5 h-5 text-white" />
            </button>
            <button className="w-10 h-10 rounded-xl bg-slate-800/50 hover:bg-slate-800/70 flex items-center justify-center transition-all">
              <Flag className="w-5 h-5 text-rose-400" />
            </button>
          </div>
        </div>
      </div>

      {/* Photo Gallery */}
      <div className="relative aspect-[3/4] bg-slate-800">
        <ImageWithFallback
          src={photos[currentPhotoIndex]}
          alt={profile.name}
          className="w-full h-full object-cover"
        />
        
        {/* Photo indicators */}
        {photos.length > 1 && (
          <div className="absolute top-4 left-0 right-0 flex gap-2 px-4">
            {photos.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentPhotoIndex(index)}
                className={`flex-1 h-1 rounded-full transition-all ${
                  index === currentPhotoIndex ? 'bg-white' : 'bg-white/30'
                }`}
              />
            ))}
          </div>
        )}

        {/* Photo navigation */}
        {photos.length > 1 && (
          <>
            <button
              onClick={() => setCurrentPhotoIndex(Math.max(0, currentPhotoIndex - 1))}
              className="absolute left-4 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-black/40 backdrop-blur-sm flex items-center justify-center opacity-0 hover:opacity-100 transition-opacity"
            >
              <ArrowLeft className="w-6 h-6 text-white" />
            </button>
            <button
              onClick={() => setCurrentPhotoIndex(Math.min(photos.length - 1, currentPhotoIndex + 1))}
              className="absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-black/40 backdrop-blur-sm flex items-center justify-center opacity-0 hover:opacity-100 transition-opacity"
            >
              <ArrowLeft className="w-6 h-6 text-white rotate-180" />
            </button>
          </>
        )}

        {/* Gradient overlay */}
        <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-slate-950 to-transparent" />

        {/* Name and basic info overlay */}
        <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
          <div className="flex items-end justify-between mb-2">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <h1 className="text-3xl">{profile.name}</h1>
                {profile.verified && (
                  <div className="w-6 h-6 rounded-full bg-blue-500 flex items-center justify-center">
                    <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                  </div>
                )}
              </div>
              <div className="flex items-center gap-3 text-slate-300">
                <span className="flex items-center gap-1">
                  <Users className="w-4 h-4" />
                  {profile.age}
                </span>
                <span className="flex items-center gap-1">
                  <MapPin className="w-4 h-4" />
                  {profile.place || profile.location}
                </span>
              </div>
            </div>
            
            {currentUser && (
              <CompatibilityScore score={profile.compatibilityScore || 85} />
            )}
          </div>
        </div>
      </div>

      {/* Profile Content */}
      <div className="px-6 py-6 space-y-6">
        {/* Video/Voice Intro */}
        {(profile.videoUrl || profile.voiceUrl) && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-3"
          >
            <h3 className="text-white flex items-center gap-2">
              <Video className="w-5 h-5 text-pink-400" />
              Intro
            </h3>
            <div className="grid grid-cols-2 gap-3">
              {profile.videoUrl && (
                <button className="aspect-video bg-slate-800/50 rounded-xl border border-slate-700/50 flex flex-col items-center justify-center gap-2 hover:bg-slate-800/70 transition-all">
                  <Video className="w-8 h-8 text-pink-400" />
                  <span className="text-sm text-slate-400">Video Intro</span>
                </button>
              )}
              {profile.voiceUrl && (
                <button className="aspect-video bg-slate-800/50 rounded-xl border border-slate-700/50 flex flex-col items-center justify-center gap-2 hover:bg-slate-800/70 transition-all">
                  <Volume2 className="w-8 h-8 text-purple-400" />
                  <span className="text-sm text-slate-400">Voice Intro</span>
                </button>
              )}
            </div>
          </motion.div>
        )}

        {/* About Section */}
        {profileSections.map((section, index) => (
          <motion.div
            key={section.title}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className="space-y-3"
          >
            <h3 className="text-white flex items-center gap-2">
              {section.icon && <section.icon className="w-5 h-5 text-pink-400" />}
              {section.title}
            </h3>
            
            {section.content && typeof section.content === 'string' && (
              <div className="bg-slate-800/30 rounded-xl p-4 border border-slate-700/50">
                <p className="text-slate-300 leading-relaxed">
                  {showFullBio || section.content.length < 200
                    ? section.content
                    : `${section.content.slice(0, 200)}...`}
                </p>
                {section.content.length > 200 && (
                  <button
                    onClick={() => setShowFullBio(!showFullBio)}
                    className="text-pink-400 hover:text-pink-300 text-sm mt-2 transition-colors"
                  >
                    {showFullBio ? 'Show less' : 'Read more'}
                  </button>
                )}
              </div>
            )}
            
            {section.content && Array.isArray(section.content) && (
              <div className="flex flex-wrap gap-2">
                {section.content.map((item: string, i: number) => (
                  <Badge
                    key={i}
                    variant="secondary"
                    className="bg-slate-800/50 border-slate-700/50 text-slate-300 hover:bg-slate-800/70 px-4 py-2"
                  >
                    {item}
                  </Badge>
                ))}
              </div>
            )}
            
            {section.items && (
              <div className="space-y-2">
                {section.items.map((item: any, i: number) => (
                  <div
                    key={i}
                    className="flex items-center justify-between bg-slate-800/30 rounded-xl p-4 border border-slate-700/50"
                  >
                    <div className="flex items-center gap-3">
                      {item.icon && <item.icon className="w-5 h-5 text-slate-500" />}
                      <span className="text-slate-400">{item.label}</span>
                    </div>
                    <span className="text-white">{item.value}</span>
                  </div>
                ))}
              </div>
            )}
            
            {section.astrology && profile.zodiacSign && (
              <div className="space-y-4">
                {/* Zodiac Sign */}
                <div className="bg-gradient-to-br from-purple-500/20 to-pink-500/20 rounded-xl p-6 border border-purple-400/30">
                  <div className="text-center">
                    <div className="text-6xl mb-3">{zodiacData[profile.zodiacSign as ZodiacSign].emoji}</div>
                    <h4 className="text-2xl text-white mb-2">{profile.zodiacSign}</h4>
                    <p className="text-purple-200 text-sm mb-4">{zodiacData[profile.zodiacSign as ZodiacSign].dates}</p>
                    <div className="flex flex-wrap gap-2 justify-center">
                      {zodiacData[profile.zodiacSign as ZodiacSign].traits.map((trait: string, i: number) => (
                        <Badge key={i} variant="secondary" className="bg-purple-500/20 border-purple-400/30 text-purple-200">
                          {trait}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Birth Chart */}
                {profile.birthChart && (
                  <div className="bg-slate-800/30 rounded-xl p-6 border border-slate-700/50">
                    <h4 className="text-white mb-4 flex items-center gap-2">
                      <Sparkles className="w-4 h-4 text-purple-400" />
                      Birth Chart
                    </h4>
                    <div className="grid grid-cols-3 gap-3">
                      <div className="text-center p-4 bg-purple-500/10 rounded-lg border border-purple-400/20">
                        <div className="text-3xl mb-2">{zodiacData[profile.birthChart.sun as ZodiacSign].emoji}</div>
                        <div className="text-sm text-slate-400">Sun</div>
                        <div className="text-white">{profile.birthChart.sun}</div>
                      </div>
                      <div className="text-center p-4 bg-purple-500/10 rounded-lg border border-purple-400/20">
                        <div className="text-3xl mb-2">{zodiacData[profile.birthChart.moon as ZodiacSign].emoji}</div>
                        <div className="text-sm text-slate-400">Moon</div>
                        <div className="text-white">{profile.birthChart.moon}</div>
                      </div>
                      <div className="text-center p-4 bg-purple-500/10 rounded-lg border border-purple-400/20">
                        <div className="text-3xl mb-2">{zodiacData[profile.birthChart.rising as ZodiacSign].emoji}</div>
                        <div className="text-sm text-slate-400">Rising</div>
                        <div className="text-white">{profile.birthChart.rising}</div>
                      </div>
                    </div>
                  </div>
                )}

                {/* Compatibility Analysis */}
                {astroCompatibility && currentUser && (
                  <div className="bg-slate-800/30 rounded-xl p-6 border border-slate-700/50">
                    <h4 className="text-white mb-4 flex items-center gap-2">
                      <Heart className="w-4 h-4 text-pink-400" />
                      Astrological Compatibility
                    </h4>
                    
                    <div className="space-y-4">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <span className="text-2xl">{zodiacData[currentUser.zodiacSign as ZodiacSign].emoji}</span>
                          <span className="text-white">{currentUser.zodiacSign}</span>
                        </div>
                        <Heart className="w-5 h-5 text-pink-400" />
                        <div className="flex items-center gap-3">
                          <span className="text-white">{profile.zodiacSign}</span>
                          <span className="text-2xl">{zodiacData[profile.zodiacSign as ZodiacSign].emoji}</span>
                        </div>
                      </div>

                      <div className="text-center">
                        <div className={`inline-block px-6 py-2 rounded-full bg-gradient-to-r ${
                          astroCompatibility.score >= 85 ? 'from-green-500/20 to-emerald-500/20 border-green-400/30' :
                          astroCompatibility.score >= 70 ? 'from-blue-500/20 to-cyan-500/20 border-blue-400/30' :
                          astroCompatibility.score >= 55 ? 'from-purple-500/20 to-pink-500/20 border-purple-400/30' :
                          'from-yellow-500/20 to-orange-500/20 border-yellow-400/30'
                        } border`}>
                          <span className="text-2xl text-white">{astroCompatibility.score}%</span>
                          <span className="text-sm text-slate-300 ml-2">{astroCompatibility.rating}</span>
                        </div>
                        <p className="text-slate-300 mt-3">{astroCompatibility.description}</p>
                      </div>

                      <div className="space-y-2">
                        <h5 className="text-white text-sm">Strengths:</h5>
                        <ul className="space-y-1">
                          {astroCompatibility.strengths.map((strength: string, i: number) => (
                            <li key={i} className="text-sm text-green-300 flex items-start gap-2">
                              <span className="text-green-400 mt-0.5">✓</span>
                              <span>{strength}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      {astroCompatibility.challenges.length > 0 && (
                        <div className="space-y-2">
                          <h5 className="text-white text-sm">Growth Areas:</h5>
                          <ul className="space-y-1">
                            {astroCompatibility.challenges.map((challenge: string, i: number) => (
                              <li key={i} className="text-sm text-yellow-300 flex items-start gap-2">
                                <span className="text-yellow-400 mt-0.5">→</span>
                                <span>{challenge}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}

                      <div className="bg-purple-500/10 rounded-lg p-4 border border-purple-400/20">
                        <p className="text-sm text-purple-200 italic">{astroCompatibility.advice}</p>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            )}
          </motion.div>
        ))}

        {/* Looking For */}
        {profile.lookingFor && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="space-y-3"
          >
            <h3 className="text-white flex items-center gap-2">
              <Heart className="w-5 h-5 text-pink-400" />
              Looking For
            </h3>
            <div className="bg-slate-800/30 rounded-xl p-4 border border-slate-700/50">
              <p className="text-slate-300">{profile.lookingFor}</p>
            </div>
          </motion.div>
        )}

        {/* Spacer for fixed action buttons */}
        {showActions && <div className="h-24" />}
      </div>

      {/* Action Buttons */}
      {showActions && (
        <div className="fixed bottom-0 left-0 right-0 bg-gradient-to-t from-slate-950 via-slate-950 to-transparent p-6 lg:px-8">
          <div className="max-w-md mx-auto flex items-center justify-center gap-4">
            {onPass && (
              <button
                onClick={onPass}
                className="w-16 h-16 rounded-full bg-slate-800/80 backdrop-blur-sm border-2 border-slate-700/50 flex items-center justify-center hover:scale-110 transition-transform shadow-xl"
              >
                <X className="w-8 h-8 text-slate-400" />
              </button>
            )}
            
            {onMessage && (
              <button
                onClick={onMessage}
                className="w-20 h-20 rounded-full bg-gradient-to-r from-blue-500 to-cyan-500 flex items-center justify-center hover:scale-110 transition-transform shadow-2xl shadow-blue-500/30"
              >
                <MessageCircle className="w-10 h-10 text-white" />
              </button>
            )}
            
            {onLike && (
              <button
                onClick={onLike}
                className="w-16 h-16 rounded-full bg-gradient-to-r from-pink-500 to-rose-500 flex items-center justify-center hover:scale-110 transition-transform shadow-2xl shadow-pink-500/30"
              >
                <Heart className="w-8 h-8 text-white fill-white" />
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
