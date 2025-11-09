import { useState, useRef, useEffect } from 'react';
import { motion } from 'motion/react';
import { Mic, Square, Play, Pause, Trash2 } from 'lucide-react';
import { toast } from 'sonner@2.0.3';

interface VoiceMessageProps {
  onSend: (audioBlob: Blob, duration: number) => void;
}

export function VoiceMessage({ onSend }: VoiceMessageProps) {
  const [isRecording, setIsRecording] = useState(false);
  const [recordingTime, setRecordingTime] = useState(0);
  const [audioBlob, setAudioBlob] = useState<Blob | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, []);

  const startRecording = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const mediaRecorder = new MediaRecorder(stream);
      mediaRecorderRef.current = mediaRecorder;

      const chunks: BlobPart[] = [];
      mediaRecorder.ondataavailable = (e) => chunks.push(e.data);
      mediaRecorder.onstop = () => {
        const blob = new Blob(chunks, { type: 'audio/webm' });
        setAudioBlob(blob);
        stream.getTracks().forEach(track => track.stop());
      };

      mediaRecorder.start();
      setIsRecording(true);
      setRecordingTime(0);

      timerRef.current = setInterval(() => {
        setRecordingTime(prev => {
          if (prev >= 60) {
            stopRecording();
            return prev;
          }
          return prev + 1;
        });
      }, 1000);
    } catch (error) {
      toast.error('Could not access microphone');
    }
  };

  const stopRecording = () => {
    if (mediaRecorderRef.current && isRecording) {
      mediaRecorderRef.current.stop();
      setIsRecording(false);
      if (timerRef.current) {
        clearInterval(timerRef.current);
      }
    }
  };

  const playAudio = () => {
    if (audioBlob && audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
        setIsPlaying(false);
      } else {
        audioRef.current.play();
        setIsPlaying(true);
      }
    }
  };

  const handleSend = () => {
    if (audioBlob) {
      onSend(audioBlob, recordingTime);
      setAudioBlob(null);
      setRecordingTime(0);
    }
  };

  const handleCancel = () => {
    setAudioBlob(null);
    setRecordingTime(0);
    setIsPlaying(false);
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  if (audioBlob) {
    return (
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="flex items-center gap-3 p-3 bg-white/10 rounded-2xl"
      >
        <audio
          ref={audioRef}
          src={URL.createObjectURL(audioBlob)}
          onEnded={() => setIsPlaying(false)}
        />
        <button
          onClick={playAudio}
          className="w-10 h-10 bg-gradient-to-r from-pink-500 to-rose-500 rounded-full flex items-center justify-center hover:scale-110 transition-transform"
        >
          {isPlaying ? (
            <Pause className="w-5 h-5 text-white" />
          ) : (
            <Play className="w-5 h-5 text-white ml-0.5" />
          )}
        </button>
        <div className="flex-1">
          <div className="h-1 bg-white/20 rounded-full overflow-hidden">
            <motion.div
              className="h-full bg-gradient-to-r from-pink-500 to-rose-500"
              initial={{ width: 0 }}
              animate={{ width: isPlaying ? '100%' : '0%' }}
              transition={{ duration: recordingTime }}
            />
          </div>
          <p className="text-xs text-pink-200 mt-1">{formatTime(recordingTime)}</p>
        </div>
        <button
          onClick={handleCancel}
          className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-white/20 transition-all"
        >
          <Trash2 className="w-4 h-4 text-white" />
        </button>
        <button
          onClick={handleSend}
          className="px-4 py-2 bg-gradient-to-r from-pink-500 to-rose-500 rounded-full text-white hover:scale-105 transition-transform"
        >
          Send
        </button>
      </motion.div>
    );
  }

  return (
    <div>
      {isRecording ? (
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="flex items-center gap-3 p-3 bg-rose-500/20 rounded-2xl border border-rose-500/30"
        >
          <div className="flex items-center gap-2 flex-1">
            <motion.div
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ duration: 1.5, repeat: Infinity }}
              className="w-3 h-3 bg-rose-500 rounded-full"
            />
            <span className="text-white">Recording...</span>
            <span className="text-pink-200">{formatTime(recordingTime)}</span>
          </div>
          <button
            onClick={stopRecording}
            className="w-10 h-10 bg-rose-500 rounded-full flex items-center justify-center hover:bg-rose-600 transition-all"
          >
            <Square className="w-5 h-5 text-white" />
          </button>
        </motion.div>
      ) : (
        <button
          onClick={startRecording}
          className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-white/20 transition-all"
        >
          <Mic className="w-5 h-5 text-white" />
        </button>
      )}
    </div>
  );
}
