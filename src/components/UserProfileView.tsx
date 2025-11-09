import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  X, 
  Edit3, 
  User, 
  Mail, 
  Calendar, 
  MapPin, 
  Heart, 
  MessageCircle, 
  Users, 
  Award,
  Shield,
  Settings,
  Camera,
  Star,
  Sparkles,
  TrendingUp,
  Clock
} from 'lucide-react';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Separator } from './ui/separator';
import { Card } from './ui/card';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { zodiacData } from '../utils/astrology';

interface UserProfileViewProps {
  user: any;
  profile: any;
  onClose: () => void;
  onEditProfile: () => void;
  onOpenSettings: () => void;
}

export function UserProfileView({ user, profile, onClose, onEditProfile, onOpenSettings }: UserProfileViewProps) {
  const [activeTab, setActiveTab] = useState<'overview' | 'activity' | 'connections'>('overview');

  const stats = [
    { label: 'Matches', value: profile?.totalMatches || 0, icon: Heart, color: 'text-pink-400', bg: 'bg-pink-500/10' },
    { label: 'Messages', value: profile?.totalMessages || 0, icon: MessageCircle, color: 'text-blue-400', bg: 'bg-blue-500/10' },
    { label: 'Likes', value: profile?.totalLikes || 0, icon: Star, color: 'text-yellow-400', bg: 'bg-yellow-500/10' },
    { label: 'Profile Views', value: profile?.profileViews || 0, icon: Users, color: 'text-purple-400', bg: 'bg-purple-500/10' },
  ];

  const recentActivity = [
    { type: 'match', text: 'New match with Sarah', time: '2 hours ago', icon: Heart, color: 'text-pink-400' },
    { type: 'message', text: 'Message from Alex', time: '5 hours ago', icon: MessageCircle, color: 'text-blue-400' },
    { type: 'like', text: 'Someone liked your profile', time: '1 day ago', icon: Star, color: 'text-yellow-400' },
  ];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-0 md:p-4"
      onClick={onClose}
    >
      <motion.div
        initial={{ x: '100%', opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        exit={{ x: '100%', opacity: 0 }}
        transition={{ type: 'spring', damping: 25, stiffness: 300 }}
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-4xl h-full md:h-[90vh] bg-gradient-to-br from-slate-900 via-slate-900 to-slate-950 md:rounded-3xl shadow-2xl overflow-hidden border-0 md:border border-slate-700/50"
      >
        {/* Header */}
        <div className="relative h-48 bg-gradient-to-br from-pink-500 via-purple-500 to-blue-500">
          <div className="absolute inset-0 bg-black/20" />
          <button
            onClick={onClose}
            className="absolute top-4 right-4 w-10 h-10 bg-black/40 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-black/60 transition-all z-10"
          >
            <X className="w-5 h-5 text-white" />
          </button>
          
          {/* Profile Image */}
          <div className="absolute -bottom-16 left-8">
            <div className="relative">
              <div className="w-32 h-32 rounded-2xl overflow-hidden border-4 border-slate-900 shadow-xl">
                <ImageWithFallback
                  src={profile?.photo || 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=400'}
                  alt={profile?.name || 'Profile'}
                  className="w-full h-full object-cover"
                />
              </div>
              <button
                onClick={onEditProfile}
                className="absolute bottom-0 right-0 w-10 h-10 bg-gradient-to-r from-pink-500 to-rose-500 rounded-xl flex items-center justify-center shadow-lg hover:scale-110 transition-transform"
              >
                <Camera className="w-5 h-5 text-white" />
              </button>
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="p-4 md:p-8 pt-20 overflow-y-auto h-[calc(100%-12rem)]">
          <div className="max-w-3xl mx-auto space-y-6">
            {/* Name and Basic Info */}
            <div className="flex flex-col md:flex-row items-start justify-between gap-4">
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-2 flex-wrap">
                  <h1 className="text-2xl md:text-3xl text-white">{profile?.name || 'User'}</h1>
                  {profile?.verified && (
                    <div className="w-6 h-6 rounded-full bg-blue-500 flex items-center justify-center">
                      <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                    </div>
                  )}
                  {profile?.zodiacSign && (
                    <Badge variant="secondary" className="bg-purple-500/20 border-purple-400/30 text-purple-200">
                      {zodiacData[profile.zodiacSign].emoji} {profile.zodiacSign}
                    </Badge>
                  )}
                </div>
                <div className="flex flex-wrap gap-3 text-slate-400 mb-3">
                  {profile?.age && (
                    <span className="flex items-center gap-1">
                      <User className="w-4 h-4" />
                      {profile.age} years old
                    </span>
                  )}
                  {profile?.place && (
                    <span className="flex items-center gap-1">
                      <MapPin className="w-4 h-4" />
                      {profile.place}
                    </span>
                  )}
                  {user?.email && (
                    <span className="flex items-center gap-1">
                      <Mail className="w-4 h-4" />
                      {user.email}
                    </span>
                  )}
                </div>
                {profile?.about && (
                  <p className="text-slate-300 max-w-2xl leading-relaxed">{profile.about}</p>
                )}
              </div>
              <div className="flex gap-2 w-full md:w-auto">
                <Button
                  onClick={onEditProfile}
                  className="flex-1 md:flex-none bg-gradient-to-r from-pink-500 to-rose-500 hover:from-pink-600 hover:to-rose-600 shadow-lg shadow-pink-500/30"
                >
                  <Edit3 className="w-4 h-4 mr-2" />
                  <span className="hidden sm:inline">Edit Profile</span>
                  <span className="sm:hidden">Edit</span>
                </Button>
                <Button
                  onClick={onOpenSettings}
                  variant="outline"
                  className="bg-slate-800/50 border-slate-700/50 text-white hover:bg-slate-800/70"
                >
                  <Settings className="w-4 h-4" />
                </Button>
              </div>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {stats.map((stat, index) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                >
                  <Card className="bg-slate-800/30 border-slate-700/50 p-4 hover:bg-slate-800/50 transition-all">
                    <div className="flex items-center gap-3 mb-2">
                      <div className={`w-10 h-10 ${stat.bg} rounded-xl flex items-center justify-center`}>
                        <stat.icon className={`w-5 h-5 ${stat.color}`} />
                      </div>
                    </div>
                    <div className="text-2xl text-white mb-1">{stat.value}</div>
                    <div className="text-sm text-slate-400">{stat.label}</div>
                  </Card>
                </motion.div>
              ))}
            </div>

            {/* Tabs */}
            <div className="flex gap-2 border-b border-slate-700/50">
              {(['overview', 'activity', 'connections'] as const).map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`px-6 py-3 capitalize transition-all relative ${
                    activeTab === tab
                      ? 'text-pink-400'
                      : 'text-slate-400 hover:text-slate-300'
                  }`}
                >
                  {tab}
                  {activeTab === tab && (
                    <motion.div
                      layoutId="activeTab"
                      className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-pink-500 to-rose-500"
                    />
                  )}
                </button>
              ))}
            </div>

            {/* Tab Content */}
            <AnimatePresence mode="wait">
              {activeTab === 'overview' && (
                <motion.div
                  key="overview"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  className="space-y-6"
                >
                  {/* Personal Info */}
                  <Card className="bg-slate-800/30 border-slate-700/50 p-6">
                    <h3 className="text-white mb-4 flex items-center gap-2">
                      <User className="w-5 h-5 text-pink-400" />
                      Personal Information
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {profile?.occupation && (
                        <div className="flex items-center gap-3 p-3 bg-slate-800/50 rounded-xl">
                          <Award className="w-5 h-5 text-slate-400" />
                          <div>
                            <div className="text-xs text-slate-400">Occupation</div>
                            <div className="text-white">{profile.occupation}</div>
                          </div>
                        </div>
                      )}
                      {profile?.education && (
                        <div className="flex items-center gap-3 p-3 bg-slate-800/50 rounded-xl">
                          <Award className="w-5 h-5 text-slate-400" />
                          <div>
                            <div className="text-xs text-slate-400">Education</div>
                            <div className="text-white">{profile.education}</div>
                          </div>
                        </div>
                      )}
                      {profile?.height && (
                        <div className="flex items-center gap-3 p-3 bg-slate-800/50 rounded-xl">
                          <TrendingUp className="w-5 h-5 text-slate-400" />
                          <div>
                            <div className="text-xs text-slate-400">Height</div>
                            <div className="text-white">{profile.height}</div>
                          </div>
                        </div>
                      )}
                      <div className="flex items-center gap-3 p-3 bg-slate-800/50 rounded-xl">
                        <Calendar className="w-5 h-5 text-slate-400" />
                        <div>
                          <div className="text-xs text-slate-400">Joined</div>
                          <div className="text-white">
                            {user?.createdAt 
                              ? new Date(user.createdAt).toLocaleDateString('en-US', { month: 'short', year: 'numeric' })
                              : 'Recently'
                            }
                          </div>
                        </div>
                      </div>
                    </div>
                  </Card>

                  {/* Interests */}
                  {profile?.tags && profile.tags.length > 0 && (
                    <Card className="bg-slate-800/30 border-slate-700/50 p-6">
                      <h3 className="text-white mb-4 flex items-center gap-2">
                        <Sparkles className="w-5 h-5 text-pink-400" />
                        Interests
                      </h3>
                      <div className="flex flex-wrap gap-2">
                        {profile.tags.map((tag: string, i: number) => (
                          <Badge
                            key={i}
                            variant="secondary"
                            className="bg-slate-800/50 border-slate-700/50 text-slate-300 px-4 py-2"
                          >
                            {tag}
                          </Badge>
                        ))}
                      </div>
                    </Card>
                  )}

                  {/* Astrology */}
                  {profile?.zodiacSign && (
                    <Card className="bg-gradient-to-br from-purple-500/10 to-pink-500/10 border-purple-400/30 p-6">
                      <h3 className="text-white mb-4 flex items-center gap-2">
                        <Star className="w-5 h-5 text-purple-400" />
                        Astrological Profile
                      </h3>
                      <div className="flex items-center gap-4">
                        <div className="text-5xl">{zodiacData[profile.zodiacSign].emoji}</div>
                        <div>
                          <div className="text-xl text-white mb-1">{profile.zodiacSign}</div>
                          <div className="text-sm text-purple-200">{zodiacData[profile.zodiacSign].dates}</div>
                          <div className="flex gap-2 mt-2">
                            {zodiacData[profile.zodiacSign].traits.slice(0, 3).map((trait: string, i: number) => (
                              <Badge key={i} variant="secondary" className="bg-purple-500/20 border-purple-400/30 text-purple-200 text-xs">
                                {trait}
                              </Badge>
                            ))}
                          </div>
                        </div>
                      </div>
                    </Card>
                  )}
                </motion.div>
              )}

              {activeTab === 'activity' && (
                <motion.div
                  key="activity"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  className="space-y-4"
                >
                  <Card className="bg-slate-800/30 border-slate-700/50 p-6">
                    <h3 className="text-white mb-4 flex items-center gap-2">
                      <Clock className="w-5 h-5 text-pink-400" />
                      Recent Activity
                    </h3>
                    <div className="space-y-3">
                      {recentActivity.map((activity, index) => (
                        <motion.div
                          key={index}
                          initial={{ opacity: 0, x: -20 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: index * 0.1 }}
                          className="flex items-center gap-4 p-4 bg-slate-800/50 rounded-xl hover:bg-slate-800/70 transition-all"
                        >
                          <div className={`w-10 h-10 bg-slate-700/50 rounded-xl flex items-center justify-center`}>
                            <activity.icon className={`w-5 h-5 ${activity.color}`} />
                          </div>
                          <div className="flex-1">
                            <div className="text-white">{activity.text}</div>
                            <div className="text-sm text-slate-400">{activity.time}</div>
                          </div>
                        </motion.div>
                      ))}
                    </div>
                  </Card>
                </motion.div>
              )}

              {activeTab === 'connections' && (
                <motion.div
                  key="connections"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  className="space-y-4"
                >
                  <Card className="bg-slate-800/30 border-slate-700/50 p-6">
                    <h3 className="text-white mb-4 flex items-center gap-2">
                      <Users className="w-5 h-5 text-pink-400" />
                      Your Connections
                    </h3>
                    <div className="text-center py-8">
                      <div className="w-16 h-16 bg-slate-800/50 rounded-full flex items-center justify-center mx-auto mb-4">
                        <Heart className="w-8 h-8 text-slate-600" />
                      </div>
                      <p className="text-slate-400">Start swiping to build your connections!</p>
                    </div>
                  </Card>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
