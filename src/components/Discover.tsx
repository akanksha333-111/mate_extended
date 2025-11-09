import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Home, 
  Bell, 
  MessageCircle, 
  User, 
  Menu, 
  Heart, 
  Filter, 
  Search,
  Settings,
  TrendingUp,
  Sparkles,
  Info
} from 'lucide-react';
import { DiscoverCards } from './DiscoverCards';
import { ChatList } from './ChatList';
import { NotificationsList } from './NotificationsList';
import { ProfileSettings } from './ProfileSettings';
import { ProfileView } from './ProfileView';
import { UserProfileView } from './UserProfileView';
import { Settings as SettingsView } from './Settings';
import { HamburgerMenu } from './HamburgerMenu';
import { MatchModal } from './MatchModal';
import { ChatWindow } from './ChatWindow';
import { ResponsiveContainer } from './ResponsiveContainer';
import { AdvancedFilters, FilterSettings } from './AdvancedFilters';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { projectId } from '../utils/supabase/info';

interface DiscoverProps {
  user: any;
}

const defaultFilters: FilterSettings = {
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
};

export function Discover({ user }: DiscoverProps) {
  const [currentView, setCurrentView] = useState<'discover' | 'notifications' | 'chats' | 'profile' | 'settings' | 'viewProfile'>('discover');
  const [menuOpen, setMenuOpen] = useState(false);
  const [matchData, setMatchData] = useState<any>(null);
  const [selectedChat, setSelectedChat] = useState<any>(null);
  const [selectedProfile, setSelectedProfile] = useState<any>(null);
  const [showFilters, setShowFilters] = useState(false);
  const [showUserProfile, setShowUserProfile] = useState(false);
  const [userProfile, setUserProfile] = useState<any>(null);
  const [filters, setFilters] = useState<FilterSettings>(defaultFilters);

  useEffect(() => {
    fetchUserProfile();
  }, []);

  const fetchUserProfile = async () => {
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
      if (!data.error) {
        setUserProfile(data.profile || data);
      }
    } catch (error) {
      console.error('Failed to fetch user profile:', error);
    }
  };

  const handleMatch = (match: any) => {
    setMatchData(match);
  };

  const handleCloseMatch = () => {
    setMatchData(null);
  };

  const handleSendMessage = (match: any) => {
    // Close match modal and switch to chat
    setMatchData(null);
    setCurrentView('chats');
    setSelectedChat(match);
  };

  const handleKeepBrowsing = () => {
    setMatchData(null);
    setCurrentView('discover');
  };

  const handleLike = (profile: any) => {
    // Switch to chats view and open chat with the liked person
    setTimeout(() => {
      setCurrentView('chats');
      setSelectedChat(profile);
    }, 1500); // Delay to show like animation
  };

  const handleChatSelect = (chat: any) => {
    setSelectedChat(chat);
  };

  const handleBackFromChat = () => {
    setSelectedChat(null);
  };

  const handleApplyFilters = (newFilters: FilterSettings) => {
    setFilters(newFilters);
  };

  const handleViewProfile = (profile: any) => {
    setSelectedProfile(profile);
    setCurrentView('viewProfile');
  };

  const handleBackFromProfile = () => {
    setSelectedProfile(null);
    setCurrentView('discover');
  };

  const handleOpenSettings = () => {
    setCurrentView('settings');
    setMenuOpen(false);
  };

  const handleBackFromSettings = () => {
    setCurrentView('discover');
  };

  const handleLogout = () => {
    // In real app, this would clear session and redirect to auth
    window.location.reload();
  };

  const handleEditProfile = () => {
    setCurrentView('profile');
  };

  return (
    <ResponsiveContainer>
      <div className="h-full w-full flex bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950">
        {/* Desktop Sidebar */}
        <motion.div
          className="w-72 bg-slate-900/50 backdrop-blur-xl border-r border-slate-800/50 flex-col hidden lg:flex"
          initial={{ x: -100, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        >
          {/* Logo & Brand */}
          <div className="p-6 border-b border-slate-800/50">
            <motion.div 
              className="flex items-center gap-3 mb-6"
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
            >
              <div className="w-10 h-10 bg-gradient-to-br from-pink-500 to-rose-500 rounded-xl flex items-center justify-center shadow-lg shadow-pink-500/30">
                <Heart className="w-5 h-5 text-white fill-white" />
              </div>
              <span className="text-2xl text-white">Mate</span>
            </motion.div>

            {/* User Profile Quick View */}
            <motion.div 
              className="relative flex items-center gap-3 p-3 bg-gradient-to-br from-slate-800/40 to-slate-800/20 rounded-xl hover:from-slate-800/60 hover:to-slate-800/40 transition-all cursor-pointer group border border-slate-700/30 hover:border-pink-500/30"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.3 }}
              onClick={() => setShowUserProfile(true)}
              whileHover={{ scale: 1.02, y: -2 }}
              whileTap={{ scale: 0.98 }}
            >
              {/* Gradient overlay */}
              <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-pink-500/0 via-pink-500/5 to-rose-500/0 opacity-0 group-hover:opacity-100 transition-opacity" />
              
              <div className="relative w-12 h-12 rounded-full bg-gradient-to-br from-pink-400 to-rose-500 flex items-center justify-center shadow-lg group-hover:shadow-pink-500/40 transition-all">
                {userProfile?.photo ? (
                  <ImageWithFallback 
                    src={userProfile.photo} 
                    alt="Profile" 
                    className="w-full h-full rounded-full object-cover"
                  />
                ) : (
                  <User className="w-6 h-6 text-white" />
                )}
                {/* Online indicator */}
                <div className="absolute -bottom-0.5 -right-0.5 w-3.5 h-3.5 bg-green-500 rounded-full border-2 border-slate-900" />
              </div>
              <div className="flex-1 min-w-0 relative">
                <p className="text-white truncate group-hover:text-pink-50 transition-colors">{userProfile?.name || user?.email || 'User'}</p>
                <p className="text-xs text-pink-400 group-hover:text-pink-300 transition-colors flex items-center gap-1">
                  <Info className="w-3 h-3" />
                  View My Profile
                </p>
              </div>
            </motion.div>
          </div>

          {/* Navigation */}
          <div className="flex-1 p-4">
            <nav className="space-y-2">
              <motion.button
                onClick={() => setCurrentView('discover')}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${
                  currentView === 'discover'
                    ? 'bg-gradient-to-r from-pink-500 to-rose-500 text-white shadow-lg shadow-pink-500/30'
                    : 'text-slate-300 hover:bg-slate-800/50'
                }`}
                whileHover={{ x: currentView !== 'discover' ? 4 : 0 }}
                whileTap={{ scale: 0.98 }}
              >
                <Home className="w-5 h-5" />
                <span>Discover</span>
              </motion.button>

              <motion.button
                onClick={() => setCurrentView('notifications')}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all relative ${
                  currentView === 'notifications'
                    ? 'bg-gradient-to-r from-pink-500 to-rose-500 text-white shadow-lg shadow-pink-500/30'
                    : 'text-slate-300 hover:bg-slate-800/50'
                }`}
                whileHover={{ x: currentView !== 'notifications' ? 4 : 0 }}
                whileTap={{ scale: 0.98 }}
              >
                <Bell className="w-5 h-5" />
                <span>Activity</span>
                <span className="ml-auto w-2 h-2 bg-green-500 rounded-full" />
              </motion.button>

              <motion.button
                onClick={() => setCurrentView('chats')}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${
                  currentView === 'chats'
                    ? 'bg-gradient-to-r from-pink-500 to-rose-500 text-white shadow-lg shadow-pink-500/30'
                    : 'text-slate-300 hover:bg-slate-800/50'
                }`}
                whileHover={{ x: currentView !== 'chats' ? 4 : 0 }}
                whileTap={{ scale: 0.98 }}
              >
                <MessageCircle className="w-5 h-5" />
                <span>Messages</span>
              </motion.button>
            </nav>

            {/* Quick Actions */}
            <div className="mt-8 pt-6 border-t border-slate-800/50">
              <p className="text-xs text-slate-500 mb-3 px-2">QUICK ACTIONS</p>
              <div className="space-y-2">
                <motion.button
                  onClick={() => setShowFilters(true)}
                  className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-slate-300 hover:bg-slate-800/50 transition-all"
                  whileHover={{ x: 4 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <Filter className="w-5 h-5" />
                  <span>Filters</span>
                </motion.button>

                <motion.button
                  className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-slate-300 hover:bg-slate-800/50 transition-all"
                  whileHover={{ x: 4 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <Sparkles className="w-5 h-5" />
                  <span>Boost Profile</span>
                </motion.button>
              </div>
            </div>
          </div>

          {/* Bottom Settings */}
          <div className="p-4 border-t border-slate-800/50">
            <motion.button
              onClick={handleOpenSettings}
              className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-slate-300 hover:bg-slate-800/50 transition-all"
              whileHover={{ x: 4 }}
              whileTap={{ scale: 0.98 }}
            >
              <Settings className="w-5 h-5" />
              <span>Settings</span>
            </motion.button>
          </div>
        </motion.div>

        {/* Main content */}
        <div className="flex-1 relative flex flex-col overflow-hidden">
          <AnimatePresence mode="wait">
            {currentView === 'discover' && (
              <DiscoverCards key="discover" user={user} onMatch={handleMatch} onLike={handleLike} onViewProfile={handleViewProfile} filters={filters} />
            )}
            {currentView === 'notifications' && (
              <NotificationsList key="notifications" user={user} />
            )}
            {currentView === 'chats' && !selectedChat && (
              <ChatList key="chats" user={user} onSelectChat={handleChatSelect} />
            )}
            {currentView === 'chats' && selectedChat && (
              <ChatWindow key="chat-window" user={user} chat={selectedChat} onBack={handleBackFromChat} />
            )}
            {currentView === 'profile' && (
              <ProfileSettings key="profile" user={user} onBack={() => setCurrentView('discover')} />
            )}
            {currentView === 'settings' && (
              <SettingsView key="settings" user={user} onBack={handleBackFromSettings} onLogout={handleLogout} onEditProfile={handleEditProfile} />
            )}
            {currentView === 'viewProfile' && selectedProfile && (
              <ProfileView 
                key="view-profile" 
                profile={selectedProfile} 
                onBack={handleBackFromProfile}
                onLike={() => handleLike(selectedProfile)}
                onPass={() => setCurrentView('discover')}
                currentUser={user}
                showActions={true}
              />
            )}
          </AnimatePresence>

          {/* Top action buttons (on discover) */}
          {currentView === 'discover' && (
            <div className="absolute top-6 right-6 flex gap-3 z-10">
              {/* Info/Profile Button - Always Visible with Pulse */}
              <motion.div className="relative group">
                <motion.button
                  initial={{ opacity: 0, scale: 0 }}
                  animate={{ 
                    opacity: 1, 
                    scale: 1,
                  }}
                  transition={{ delay: 0.1 }}
                  onClick={() => setShowUserProfile(true)}
                  className="w-12 h-12 bg-gradient-to-br from-pink-500 to-rose-500 backdrop-blur-xl rounded-xl flex items-center justify-center border border-pink-400/50 hover:from-pink-600 hover:to-rose-600 transition-all shadow-xl shadow-pink-500/30 hover:shadow-pink-500/50 hover:scale-110 relative z-10"
                >
                  <Info className="w-5 h-5 text-white" />
                </motion.button>
                
                {/* Pulse animation ring */}
                <motion.div
                  className="absolute inset-0 rounded-xl bg-gradient-to-br from-pink-500 to-rose-500 opacity-75"
                  animate={{
                    scale: [1, 1.2, 1],
                    opacity: [0.5, 0, 0.5],
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    ease: "easeInOut"
                  }}
                />
                
                {/* Tooltip */}
                <div className="absolute top-full right-0 mt-2 px-3 py-1.5 bg-slate-900/95 backdrop-blur-sm rounded-lg text-xs text-white whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none shadow-xl border border-slate-700/50">
                  View My Profile
                  <div className="absolute -top-1 right-4 w-2 h-2 bg-slate-900 rotate-45 border-l border-t border-slate-700/50" />
                </div>
              </motion.div>
              <motion.button
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.2 }}
                onClick={() => setShowFilters(true)}
                className="w-12 h-12 bg-slate-900/80 backdrop-blur-xl rounded-xl flex items-center justify-center border border-slate-700/50 hover:bg-slate-800/80 transition-all"
              >
                <Filter className="w-5 h-5 text-white" />
              </motion.button>
              <motion.button
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.3 }}
                onClick={() => setMenuOpen(true)}
                className="w-12 h-12 bg-slate-900/80 backdrop-blur-xl rounded-xl flex items-center justify-center border border-slate-700/50 hover:bg-slate-800/80 transition-all"
              >
                <Menu className="w-5 h-5 text-white" />
              </motion.button>
            </div>
          )}

          {/* Mobile Bottom Navigation */}
          <div className="lg:hidden absolute bottom-0 left-0 right-0 bg-slate-900/80 backdrop-blur-xl border-t border-slate-800/50 z-20">
            <div className="flex items-center justify-around py-3 px-2">
              <button
                onClick={() => setCurrentView('discover')}
                className={`flex flex-col items-center gap-1 transition-all ${
                  currentView === 'discover' ? 'text-pink-400' : 'text-slate-400'
                }`}
              >
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${
                  currentView === 'discover'
                    ? 'bg-gradient-to-br from-pink-500 to-rose-500 shadow-lg shadow-pink-500/30'
                    : 'bg-slate-800/50'
                }`}>
                  <Home className="w-5 h-5" />
                </div>
                <span className="text-xs">Discover</span>
              </button>

              <button
                onClick={() => setCurrentView('notifications')}
                className={`flex flex-col items-center gap-1 transition-all ${
                  currentView === 'notifications' ? 'text-pink-400' : 'text-slate-400'
                }`}
              >
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${
                  currentView === 'notifications'
                    ? 'bg-gradient-to-br from-pink-500 to-rose-500 shadow-lg shadow-pink-500/30'
                    : 'bg-slate-800/50'
                }`}>
                  <Bell className="w-5 h-5" />
                </div>
                <span className="text-xs">Activity</span>
              </button>

              <button
                onClick={() => setCurrentView('chats')}
                className={`flex flex-col items-center gap-1 transition-all ${
                  currentView === 'chats' ? 'text-pink-400' : 'text-slate-400'
                }`}
              >
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${
                  currentView === 'chats'
                    ? 'bg-gradient-to-br from-pink-500 to-rose-500 shadow-lg shadow-pink-500/30'
                    : 'bg-slate-800/50'
                }`}>
                  <MessageCircle className="w-5 h-5" />
                </div>
                <span className="text-xs">Chats</span>
              </button>

              <button
                onClick={() => setShowUserProfile(true)}
                className={`flex flex-col items-center gap-1 transition-all ${
                  showUserProfile ? 'text-pink-400' : 'text-slate-400'
                }`}
              >
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${
                  showUserProfile
                    ? 'bg-gradient-to-br from-pink-500 to-rose-500 shadow-lg shadow-pink-500/30'
                    : 'bg-slate-800/50'
                }`}>
                  <User className="w-5 h-5" />
                </div>
                <span className="text-xs">Profile</span>
              </button>
            </div>
          </div>
        </div>

        {/* Hamburger menu */}
        <AnimatePresence>
          {menuOpen && (
            <HamburgerMenu user={user} onClose={() => setMenuOpen(false)} onOpenSettings={handleOpenSettings} />
          )}
        </AnimatePresence>

        {/* Match modal */}
        <AnimatePresence>
          {matchData && (
            <motion.div
              key="match-modal"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 flex items-center justify-center"
            >
              {/* Backdrop */}
              <div className="absolute inset-0 bg-black/60" onClick={handleKeepBrowsing} />

              {/* Modal Card */}
              <motion.div
                initial={{ scale: 0.9, y: 20, opacity: 0 }}
                animate={{ scale: 1, y: 0, opacity: 1 }}
                exit={{ scale: 0.9, y: 20, opacity: 0 }}
                transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                className="relative z-10 w-full max-w-md bg-gradient-to-br from-white/6 to-white/3 backdrop-blur-md rounded-2xl p-6 border border-white/10 text-center"
              >
                <h2 className="text-2xl text-white font-bold mb-2">It's a match! 💖</h2>
                <p className="text-sm text-pink-100 mb-4">You and <span className="font-semibold text-white">{matchData.name}</span> liked each other.</p>

                <div className="flex items-center justify-center gap-4 mb-4">
                  <img src={matchData.photo} alt={matchData.name} className="w-20 h-20 rounded-full object-cover shadow-lg" />
                  <div className="text-left">
                    <div className="text-white font-semibold">{matchData.name}, {matchData.age}</div>
                    <div className="text-pink-200 text-sm">{matchData.place}</div>
                  </div>
                </div>

                <div className="flex items-center justify-center gap-3">
                  <button
                    onClick={() => handleSendMessage(matchData)}
                    className="flex-1 px-4 py-2 bg-pink-500 text-white rounded-lg font-semibold shadow"
                  >
                    Send Message
                  </button>
                  <button
                    onClick={handleKeepBrowsing}
                    className="flex-1 px-4 py-2 bg-transparent border border-white/20 text-white rounded-lg"
                  >
                    Keep Browsing
                  </button>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Advanced Filters */}
        <AnimatePresence>
          {showFilters && (
            <AdvancedFilters
              currentFilters={filters}
              onApply={handleApplyFilters}
              onClose={() => setShowFilters(false)}
            />
          )}
        </AnimatePresence>

        {/* User Profile View Modal */}
        <AnimatePresence>
          {showUserProfile && userProfile && (
            <UserProfileView
              user={user}
              profile={userProfile}
              onClose={() => setShowUserProfile(false)}
              onEditProfile={() => {
                setShowUserProfile(false);
                setCurrentView('profile');
              }}
              onOpenSettings={() => {
                setShowUserProfile(false);
                handleOpenSettings();
              }}
            />
          )}
        </AnimatePresence>
      </div>
    </ResponsiveContainer>
  );
}
