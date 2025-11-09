import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { 
  MessageCircle, 
  Search, 
  TrendingUp, 
  Sparkles, 
  Heart, 
  Brain, 
  Calendar, 
  Coffee,
  Music,
  MapPin,
  Film,
  BookOpen,
  Gamepad2,
  Palette
} from 'lucide-react';
import { Input } from './ui/input';
import { ScrollArea } from './ui/scroll-area';
import { projectId, publicAnonKey } from '../utils/supabase/info';
import { toast } from 'sonner@2.0.3';

interface ChatListProps {
  user: any;
  onSelectChat: (chat: any) => void;
}

const discoverItems = [
  {
    id: 1,
    icon: Heart,
    title: 'Date Ideas',
    description: 'Explore curated date suggestions nearby',
    gradient: 'from-red-500 to-pink-500',
    color: 'red'
  },
  {
    id: 2,
    icon: Calendar,
    title: 'Event Matches',
    description: 'Find singles attending local events',
    gradient: 'from-amber-500 to-orange-500',
    color: 'amber'
  },
  {
    id: 3,
    icon: Music,
    title: 'Music Vibes',
    description: 'Match based on your music taste',
    gradient: 'from-green-500 to-emerald-500',
    color: 'green'
  },
  {
    id: 4,
    icon: Film,
    title: 'Movie Nights',
    description: 'Connect over your favorite films',
    gradient: 'from-indigo-500 to-purple-500',
    color: 'indigo'
  },
  {
    id: 8,
    icon: Coffee,
    title: 'Coffee Meetups',
    description: 'Casual coffee dates in your area',
    gradient: 'from-yellow-600 to-amber-600',
    color: 'yellow'
  },
  {
    id: 9,
    icon: BookOpen,
    title: 'Book Clubs',
    description: 'Meet readers with similar interests',
    gradient: 'from-teal-500 to-cyan-500',
    color: 'teal'
  },
  {
    id: 10,
    icon: Gamepad2,
    title: 'Gaming Partners',
    description: 'Find your player two for co-op games',
    gradient: 'from-purple-500 to-pink-500',
    color: 'purple'
  },
  {
    id: 11,
    icon: Palette,
    title: 'Art & Culture',
    description: 'Connect through creative passions',
    gradient: 'from-rose-500 to-orange-500',
    color: 'rose'
  },
  {
    id: 12,
    icon: MapPin,
    title: 'Travel Buddies',
    description: 'Find adventure companions worldwide',
    gradient: 'from-sky-500 to-blue-500',
    color: 'sky'
  }
];

export function ChatList({ user, onSelectChat }: ChatListProps) {
  const [matches, setMatches] = useState<any[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchMatches();
  }, []);

  const fetchMatches = async () => {
    try {
      const response = await fetch(
        `https://${projectId}.supabase.co/functions/v1/make-server-fa37b4ac/matches`,
        {
          headers: {
            'Authorization': `Bearer ${user.accessToken}`,
          },
        }
      );

      const data = await response.json();

      if (data.error) {
        toast.error(data.error);
        setLoading(false);
        return;
      }

      setMatches(data);
      setLoading(false);
    } catch (error) {
      console.error('Failed to fetch matches:', error);
      toast.error('Failed to load chats');
      setLoading(false);
    }
  };

  const filteredMatches = matches.filter(match =>
    match.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <motion.div
      className="flex-1 flex flex-col h-full bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950"
      initial={{ opacity: 0, x: 50 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -50 }}
      transition={{ duration: 0.4 }}
    >
      {/* Header */}
      <div className="p-4 md:p-6 lg:p-8 border-b border-white/10 bg-gradient-to-r from-slate-900/50 to-slate-800/50 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-2xl md:text-3xl lg:text-4xl text-white mb-4">Messages</h1>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-slate-400" />
            <Input
              type="text"
              placeholder="Search conversations..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 bg-slate-800/50 border-slate-700/50 text-white placeholder:text-slate-500 focus:border-pink-500/50 focus:ring-pink-500/20 rounded-xl"
            />
          </div>
        </div>
      </div>

      <ScrollArea className="flex-1">
        <div className="max-w-7xl mx-auto p-4 md:p-6 lg:p-8">
          {loading ? (
            <div className="flex items-center justify-center h-64">
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                className="w-8 h-8 border-4 border-pink-500 border-t-transparent rounded-full"
              />
            </div>
          ) : (
            <div className="space-y-8">
              {/* Active Chats Section */}
              <section>
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-xl text-white/90">Active Chats</h2>
                  {filteredMatches.length > 0 && (
                    <span className="text-sm text-slate-400">
                      {filteredMatches.length} {filteredMatches.length === 1 ? 'conversation' : 'conversations'}
                    </span>
                  )}
                </div>

                {filteredMatches.length === 0 ? (
                  <div className="flex flex-col items-center justify-center p-12 text-center bg-slate-900/30 rounded-2xl border border-slate-800/50">
                    <div className="w-20 h-20 bg-gradient-to-br from-pink-500/20 to-rose-500/20 rounded-full flex items-center justify-center mb-4">
                      <MessageCircle className="w-10 h-10 text-pink-400" />
                    </div>
                    <h3 className="text-xl text-white mb-2">No Messages Yet</h3>
                    <p className="text-slate-400">Start swiping to find your perfect match!</p>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {filteredMatches.map((match, index) => (
                      <motion.button
                        key={match.userId}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.05 }}
                        onClick={() => onSelectChat(match)}
                        className="group relative p-4 bg-gradient-to-br from-slate-800/40 to-slate-900/40 hover:from-slate-800/60 hover:to-slate-900/60 rounded-2xl border border-slate-700/50 hover:border-pink-500/30 transition-all duration-300 text-left overflow-hidden"
                      >
                        {/* Gradient overlay on hover */}
                        <div className="absolute inset-0 bg-gradient-to-br from-pink-500/0 to-rose-500/0 group-hover:from-pink-500/10 group-hover:to-rose-500/10 transition-all duration-300 rounded-2xl" />
                        
                        <div className="relative flex items-start gap-3">
                          {/* Avatar */}
                          <div className="relative flex-shrink-0">
                            <div className="w-14 h-14 rounded-full overflow-hidden ring-2 ring-slate-700/50 group-hover:ring-pink-500/50 transition-all duration-300">
                              <img
                                src={match.photo}
                                alt={match.name}
                                className="w-full h-full object-cover"
                              />
                            </div>
                            {/* Online indicator */}
                            <div className="absolute bottom-0 right-0 w-4 h-4 bg-green-500 rounded-full border-2 border-slate-900" />
                          </div>

                          {/* Content */}
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center justify-between mb-1">
                              <h3 className="text-white truncate group-hover:text-pink-300 transition-colors">
                                {match.name}, {match.age}
                              </h3>
                              <span className="text-xs text-slate-500 ml-2 flex-shrink-0">
                                {new Date(match.matchedAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                              </span>
                            </div>
                            <p className="text-sm text-slate-400 truncate">
                              Matched recently • Start chatting!
                            </p>
                          </div>
                        </div>

                        {/* Hover arrow */}
                        <motion.div
                          initial={{ opacity: 0, x: -10 }}
                          className="absolute right-4 top-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-all duration-300"
                        >
                          <div className="w-8 h-8 bg-pink-500/20 rounded-full flex items-center justify-center">
                            <MessageCircle className="w-4 h-4 text-pink-400" />
                          </div>
                        </motion.div>
                      </motion.button>
                    ))}
                  </div>
                )}
              </section>

              {/* Discover Section */}
              <section className="mt-12">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-10 h-10 bg-gradient-to-br from-pink-500 to-rose-500 rounded-xl flex items-center justify-center">
                    <Sparkles className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <h2 className="text-2xl text-white">Discover</h2>
                    <p className="text-sm text-slate-400">Explore new ways to connect</p>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                  {discoverItems.map((item, index) => {
                    const Icon = item.icon;
                    return (
                      <motion.button
                        key={item.id}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 + index * 0.03 }}
                        className="group relative p-6 bg-gradient-to-br from-slate-800/30 to-slate-900/30 hover:from-slate-800/50 hover:to-slate-900/50 rounded-2xl border border-slate-700/30 hover:border-slate-600/50 transition-all duration-300 text-left overflow-hidden"
                      >
                        {/* Animated gradient background */}
                        <div className={`absolute inset-0 bg-gradient-to-br ${item.gradient} opacity-0 group-hover:opacity-10 transition-all duration-500 rounded-2xl`} />
                        
                        {/* Icon */}
                        <div className={`relative w-12 h-12 bg-gradient-to-br ${item.gradient} rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300 shadow-lg`}>
                          <Icon className="w-6 h-6 text-white" />
                        </div>

                        {/* Content */}
                        <div className="relative">
                          <h3 className="text-white mb-2 group-hover:text-pink-300 transition-colors">
                            {item.title}
                          </h3>
                          <p className="text-sm text-slate-400 leading-relaxed">
                            {item.description}
                          </p>
                        </div>

                        {/* Hover indicator */}
                        <div className="absolute bottom-4 right-4 opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-x-2 group-hover:translate-x-0">
                          <div className={`w-8 h-8 bg-gradient-to-br ${item.gradient} rounded-full flex items-center justify-center shadow-lg`}>
                            <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                            </svg>
                          </div>
                        </div>
                      </motion.button>
                    );
                  })}
                </div>
              </section>
            </div>
          )}
        </div>
      </ScrollArea>
    </motion.div>
  );
}
