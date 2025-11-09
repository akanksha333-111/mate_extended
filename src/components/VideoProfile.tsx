import { useState, useRef } from 'react';
import { motion } from 'motion/react';
import { Play, Pause, Volume2, VolumeX, Maximize2 } from 'lucide-react';

interface VideoProfileProps {
  videoUrl?: string;
  posterUrl: string;
  name: string;
}

export function VideoProfile({ videoUrl, posterUrl, name }: VideoProfileProps) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(true);
  const videoRef = useRef<HTMLVideoElement>(null);

  const togglePlay = () => {
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause();
      } else {
        videoRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  const toggleMute = () => {
    if (videoRef.current) {
      videoRef.current.muted = !isMuted;
      setIsMuted(!isMuted);
    }
  };

  if (!videoUrl) {
    return (
      <div className="relative w-full h-full">
        <img src={posterUrl} alt={name} className="w-full h-full object-cover" />
      </div>
    );
  }

  return (
    <div className="relative w-full h-full group">
      <video
        ref={videoRef}
        src={videoUrl}
        poster={posterUrl}
        className="w-full h-full object-cover"
        loop
        playsInline
        muted={isMuted}
        onEnded={() => setIsPlaying(false)}
      />

      {/* Controls Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity">
        {/* Play/Pause button */}
        <button
          onClick={togglePlay}
          className="absolute inset-0 flex items-center justify-center"
        >
          {!isPlaying && (
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              className="w-16 h-16 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center"
            >
              <Play className="w-8 h-8 text-white ml-1" />
            </motion.div>
          )}
        </button>

        {/* Bottom controls */}
        <div className="absolute bottom-4 right-4 flex gap-2">
          <button
            onClick={toggleMute}
            className="w-10 h-10 bg-black/40 backdrop-blur-md rounded-full flex items-center justify-center hover:bg-black/60 transition-all"
          >
            {isMuted ? (
              <VolumeX className="w-5 h-5 text-white" />
            ) : (
              <Volume2 className="w-5 h-5 text-white" />
            )}
          </button>
        </div>

        {/* Video indicator badge */}
        {!isPlaying && (
          <div className="absolute top-4 left-4 px-3 py-1.5 bg-gradient-to-r from-pink-500/90 to-rose-500/90 backdrop-blur-md rounded-full flex items-center gap-2">
            <Play className="w-3 h-3 text-white" />
            <span className="text-xs text-white">Video Intro</span>
          </div>
        )}
      </div>
    </div>
  );
}
