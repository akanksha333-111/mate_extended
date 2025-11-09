import { motion } from 'motion/react';
import { MapPin, Clock, DollarSign, Heart, ExternalLink, Sparkles } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface DateIdea {
  id: string;
  title: string;
  description: string;
  category: string;
  location: string;
  duration: string;
  cost: 'Free' | '$' | '$$' | '$$$';
  imageUrl: string;
  matchScore?: number;
}

interface DateIdeasProps {
  ideas: DateIdea[];
  partnerName?: string;
  onSelect: (idea: DateIdea) => void;
}

export function DateIdeas({ ideas, partnerName, onSelect }: DateIdeasProps) {
  const getCostColor = (cost: string) => {
    switch (cost) {
      case 'Free': return 'text-green-400';
      case '$': return 'text-blue-400';
      case '$$': return 'text-pink-400';
      case '$$$': return 'text-rose-400';
      default: return 'text-white';
    }
  };

  return (
    <div className="p-6">
      <div className="mb-6">
        <div className="flex items-center gap-2 mb-2">
          <Sparkles className="w-5 h-5 text-pink-400" />
          <h2 className="text-2xl text-white">Date Ideas</h2>
        </div>
        {partnerName && (
          <p className="text-pink-200">
            Perfect activities for you and {partnerName}
          </p>
        )}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {ideas.map((idea, index) => (
          <motion.div
            key={idea.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className="bg-white/5 backdrop-blur-md rounded-2xl overflow-hidden border border-white/10 hover:border-pink-400/30 transition-all group cursor-pointer"
            onClick={() => onSelect(idea)}
          >
            <div className="relative h-48 overflow-hidden">
              <ImageWithFallback
                src={idea.imageUrl}
                alt={idea.title}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent" />
              
              {idea.matchScore && (
                <div className="absolute top-3 right-3 px-3 py-1.5 bg-gradient-to-r from-pink-500 to-rose-500 rounded-full flex items-center gap-1">
                  <Heart className="w-3 h-3 text-white fill-white" />
                  <span className="text-xs text-white">{idea.matchScore}% Match</span>
                </div>
              )}

              <div className="absolute bottom-3 left-3 right-3">
                <h3 className="text-white mb-1">{idea.title}</h3>
                <p className="text-sm text-pink-200 line-clamp-2">{idea.description}</p>
              </div>
            </div>

            <div className="p-4 space-y-3">
              <div className="flex items-center gap-4 text-sm">
                <div className="flex items-center gap-1.5 text-pink-200">
                  <MapPin className="w-4 h-4" />
                  <span>{idea.location}</span>
                </div>
                <div className="flex items-center gap-1.5 text-pink-200">
                  <Clock className="w-4 h-4" />
                  <span>{idea.duration}</span>
                </div>
              </div>

              <div className="flex items-center justify-between">
                <div className="flex items-center gap-1.5">
                  <DollarSign className={`w-4 h-4 ${getCostColor(idea.cost)}`} />
                  <span className={getCostColor(idea.cost)}>{idea.cost}</span>
                </div>
                <span className="px-3 py-1 bg-white/10 rounded-full text-xs text-white">
                  {idea.category}
                </span>
              </div>

              <button className="w-full py-2 bg-gradient-to-r from-pink-500/20 to-rose-500/20 hover:from-pink-500/30 hover:to-rose-500/30 border border-pink-400/30 rounded-xl text-white text-sm transition-all flex items-center justify-center gap-2 group-hover:border-pink-400/50">
                Suggest this date
                <ExternalLink className="w-4 h-4" />
              </button>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

// Sample date ideas data
export const sampleDateIdeas: DateIdea[] = [
  {
    id: '1',
    title: 'Sunset Picnic',
    description: 'Pack a basket and watch the sunset together at a scenic spot',
    category: 'Outdoor',
    location: 'Local Park',
    duration: '2-3 hours',
    cost: '$',
    imageUrl: 'https://images.unsplash.com/photo-1606787366850-de6330128bfc?w=800',
    matchScore: 85,
  },
  {
    id: '2',
    title: 'Art Gallery Tour',
    description: 'Explore local art exhibitions and discuss your favorite pieces',
    category: 'Culture',
    location: 'City Center',
    duration: '2 hours',
    cost: 'Free',
    imageUrl: 'https://images.unsplash.com/photo-1561214115-f2f134cc4912?w=800',
    matchScore: 78,
  },
  {
    id: '3',
    title: 'Cooking Class',
    description: 'Learn to make a new cuisine together with a professional chef',
    category: 'Food & Drink',
    location: 'Downtown',
    duration: '3 hours',
    cost: '$$',
    imageUrl: 'https://images.unsplash.com/photo-1556910103-1c02745aae4d?w=800',
    matchScore: 92,
  },
  {
    id: '4',
    title: 'Live Music Night',
    description: 'Enjoy local bands and great atmosphere at a cozy venue',
    category: 'Entertainment',
    location: 'Music District',
    duration: '3-4 hours',
    cost: '$$',
    imageUrl: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=800',
    matchScore: 88,
  },
];
