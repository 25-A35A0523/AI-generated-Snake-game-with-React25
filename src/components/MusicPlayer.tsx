import React, { useState, useRef, useEffect } from 'react';
import { TRACKS } from '../constants';
import { Play, Pause, SkipBack, SkipForward, Music2, Volume2 } from 'lucide-react';
import { motion } from 'motion/react';

const MusicPlayer: React.FC = () => {
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const audioRef = useRef<HTMLAudioElement>(null);
  
  const currentTrack = TRACKS[currentTrackIndex];

  useEffect(() => {
    if (isPlaying) {
      audioRef.current?.play();
    } else {
      audioRef.current?.pause();
    }
  }, [isPlaying, currentTrackIndex]);

  const togglePlay = () => setIsPlaying(!isPlaying);

  const nextTrack = () => {
    setCurrentTrackIndex((prev) => (prev + 1) % TRACKS.length);
    setProgress(0);
  };

  const prevTrack = () => {
    setCurrentTrackIndex((prev) => (prev - 1 + TRACKS.length) % TRACKS.length);
    setProgress(0);
  };

  const handleTimeUpdate = () => {
    if (audioRef.current) {
      const current = audioRef.current.currentTime;
      const duration = audioRef.current.duration;
      setProgress((current / duration) * 100);
    }
  };

  return (
    <div className="w-full max-w-[400px] bg-void-black/80 backdrop-blur-xl glitch-border p-8 animate-tear">
      <audio
        ref={audioRef}
        src={currentTrack.url}
        onTimeUpdate={handleTimeUpdate}
        onEnded={nextTrack}
      />
      
      <div className="flex items-center gap-8">
        <motion.div
          key={currentTrack.id}
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="relative w-28 h-28 flex-shrink-0"
        >
          <img
            src={currentTrack.cover}
            alt={currentTrack.title}
            className="w-full h-full object-cover rounded-none border-4 border-glitch-magenta glitch-skew"
            referrerPolicy="no-referrer"
          />
          {isPlaying && (
            <div className="absolute inset-0 flex items-center justify-center bg-glitch-cyan/20">
              <div className="flex gap-1 items-end h-10">
                {[1, 2, 3, 4, 5].map((i) => (
                  <motion.div
                    key={i}
                    animate={{ height: [4, 32, 8, 40, 4] }}
                    transition={{ repeat: Infinity, duration: 0.5, delay: i * 0.05 }}
                    className="w-1.5 bg-glitch-yellow"
                  />
                ))}
              </div>
            </div>
          )}
        </motion.div>

        <div className="flex-1 min-w-0">
          <h3 className="text-2xl font-black truncate glitch-text-cyan glitch-skew">{currentTrack.title}</h3>
          <p className="text-sm text-glitch-magenta truncate uppercase tracking-widest opacity-80">{currentTrack.artist}</p>
          
          <div className="mt-6 flex items-center gap-6">
            <button onClick={prevTrack} className="text-glitch-cyan hover:text-glitch-magenta transition-all duration-300">
              <SkipBack size={24} className="glitch-skew" />
            </button>
            <button
              onClick={togglePlay}
              className="w-14 h-14 flex items-center justify-center bg-glitch-magenta text-void-black hover:bg-glitch-cyan transition-all duration-300 shadow-[4px_4px_0px_#00ffff]"
            >
              {isPlaying ? (
                <Pause size={28} fill="currentColor" />
              ) : (
                <Play size={28} fill="currentColor" className="ml-1" />
              )}
            </button>
            <button onClick={nextTrack} className="text-glitch-cyan hover:text-glitch-magenta transition-all duration-300">
              <SkipForward size={24} className="glitch-skew" />
            </button>
          </div>
        </div>
      </div>

      <div className="mt-8 space-y-3">
        <div className="h-3 w-full bg-glitch-cyan/20 rounded-none overflow-hidden border-2 border-glitch-cyan">
          <motion.div
            className="h-full bg-glitch-yellow"
            animate={{ width: `${progress}%` }}
            transition={{ type: 'spring', bounce: 0, duration: 0.2 }}
          />
        </div>
        <div className="flex justify-between text-xs font-bold text-glitch-cyan uppercase tracking-[0.2em]">
          <div className="flex items-center gap-2">
            <Music2 size={12} className="text-glitch-magenta" />
            <span>STREAM_ACTIVE</span>
          </div>
          <div className="flex items-center gap-2">
            <Volume2 size={12} className="text-glitch-magenta" />
            <span>MONO_LINK</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MusicPlayer;
