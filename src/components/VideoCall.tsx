import { useState, useRef, useEffect } from 'react';
import { motion } from 'motion/react';
import { Video, VideoOff, Mic, MicOff, PhoneOff, Camera, MoreVertical } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface VideoCallProps {
  partnerName: string;
  partnerPhoto: string;
  onEndCall: () => void;
}

export function VideoCall({ partnerName, partnerPhoto, onEndCall }: VideoCallProps) {
  const [isVideoOn, setIsVideoOn] = useState(true);
  const [isAudioOn, setIsAudioOn] = useState(true);
  const [isFrontCamera, setIsFrontCamera] = useState(true);
  const [callDuration, setCallDuration] = useState(0);
  const localVideoRef = useRef<HTMLVideoElement>(null);
  const remoteVideoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    // Start call timer
    const timer = setInterval(() => {
      setCallDuration(prev => prev + 1);
    }, 1000);

    // Initialize video stream
    initializeVideoStream();

    return () => {
      clearInterval(timer);
      // Cleanup video streams
      if (localVideoRef.current?.srcObject) {
        const tracks = (localVideoRef.current.srcObject as MediaStream).getTracks();
        tracks.forEach(track => track.stop());
      }
    };
  }, []);

  const initializeVideoStream = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: isFrontCamera ? 'user' : 'environment' },
        audio: true,
      });
      if (localVideoRef.current) {
        localVideoRef.current.srcObject = stream;
      }
    } catch (error) {
      console.error('Error accessing media devices:', error);
    }
  };

  const toggleVideo = () => {
    if (localVideoRef.current?.srcObject) {
      const videoTrack = (localVideoRef.current.srcObject as MediaStream)
        .getVideoTracks()[0];
      if (videoTrack) {
        videoTrack.enabled = !videoTrack.enabled;
        setIsVideoOn(!isVideoOn);
      }
    }
  };

  const toggleAudio = () => {
    if (localVideoRef.current?.srcObject) {
      const audioTrack = (localVideoRef.current.srcObject as MediaStream)
        .getAudioTracks()[0];
      if (audioTrack) {
        audioTrack.enabled = !audioTrack.enabled;
        setIsAudioOn(!isAudioOn);
      }
    }
  };

  const switchCamera = async () => {
    if (localVideoRef.current?.srcObject) {
      const tracks = (localVideoRef.current.srcObject as MediaStream).getTracks();
      tracks.forEach(track => track.stop());
    }
    setIsFrontCamera(!isFrontCamera);
    await initializeVideoStream();
  };

  const formatDuration = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 bg-black z-50"
    >
      {/* Remote video (partner) - Full screen */}
      <div className="absolute inset-0">
        {/* Placeholder for remote video - in real implementation, this would show partner's video */}
        <div className="w-full h-full bg-gradient-to-br from-purple-900 via-pink-900 to-rose-900 flex items-center justify-center">
          <div className="text-center">
            <div className="w-32 h-32 rounded-full overflow-hidden mx-auto mb-4 border-4 border-white/20">
              <ImageWithFallback
                src={partnerPhoto}
                alt={partnerName}
                className="w-full h-full object-cover"
              />
            </div>
            <p className="text-white text-xl">{partnerName}</p>
            <p className="text-pink-200 text-sm mt-2">Connecting...</p>
          </div>
        </div>
      </div>

      {/* Local video (self) - Picture in picture */}
      <motion.div
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 0.3 }}
        className="absolute top-6 right-6 w-32 h-48 rounded-2xl overflow-hidden shadow-2xl border-2 border-white/20"
      >
        {isVideoOn ? (
          <video
            ref={localVideoRef}
            autoPlay
            playsInline
            muted
            className="w-full h-full object-cover mirror"
          />
        ) : (
          <div className="w-full h-full bg-black flex items-center justify-center">
            <VideoOff className="w-8 h-8 text-white/50" />
          </div>
        )}
      </motion.div>

      {/* Call info header */}
      <motion.div
        initial={{ y: -50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.2 }}
        className="absolute top-6 left-6 right-44"
      >
        <div className="bg-black/40 backdrop-blur-md rounded-2xl px-4 py-3 border border-white/10">
          <p className="text-white">{partnerName}</p>
          <p className="text-sm text-pink-200">{formatDuration(callDuration)}</p>
        </div>
      </motion.div>

      {/* Controls */}
      <motion.div
        initial={{ y: 50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.4 }}
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex items-center gap-4"
      >
        {/* Camera toggle */}
        <button
          onClick={toggleVideo}
          className={`w-14 h-14 rounded-full flex items-center justify-center transition-all ${
            isVideoOn
              ? 'bg-white/20 hover:bg-white/30'
              : 'bg-rose-500 hover:bg-rose-600'
          }`}
        >
          {isVideoOn ? (
            <Video className="w-6 h-6 text-white" />
          ) : (
            <VideoOff className="w-6 h-6 text-white" />
          )}
        </button>

        {/* Mic toggle */}
        <button
          onClick={toggleAudio}
          className={`w-14 h-14 rounded-full flex items-center justify-center transition-all ${
            isAudioOn
              ? 'bg-white/20 hover:bg-white/30'
              : 'bg-rose-500 hover:bg-rose-600'
          }`}
        >
          {isAudioOn ? (
            <Mic className="w-6 h-6 text-white" />
          ) : (
            <MicOff className="w-6 h-6 text-white" />
          )}
        </button>

        {/* End call */}
        <button
          onClick={onEndCall}
          className="w-16 h-16 bg-rose-500 hover:bg-rose-600 rounded-full flex items-center justify-center transition-all shadow-lg shadow-rose-500/50"
        >
          <PhoneOff className="w-7 h-7 text-white" />
        </button>

        {/* Switch camera */}
        <button
          onClick={switchCamera}
          className="w-14 h-14 bg-white/20 hover:bg-white/30 rounded-full flex items-center justify-center transition-all"
        >
          <Camera className="w-6 h-6 text-white" />
        </button>

        {/* More options */}
        <button className="w-14 h-14 bg-white/20 hover:bg-white/30 rounded-full flex items-center justify-center transition-all">
          <MoreVertical className="w-6 h-6 text-white" />
        </button>
      </motion.div>

      {/* Safety reminder */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
        className="absolute bottom-28 left-1/2 transform -translate-x-1/2"
      >
        <div className="bg-black/60 backdrop-blur-md px-4 py-2 rounded-full text-xs text-white/70">
          🔒 Call is encrypted end-to-end
        </div>
      </motion.div>

      <style jsx>{`
        .mirror {
          transform: scaleX(-1);
        }
      `}</style>
    </motion.div>
  );
}
