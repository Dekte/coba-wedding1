import React, { useEffect, useRef, useState } from 'react';
import { ASSETS } from '../constants';
import { Music, Pause, Play } from 'lucide-react';

interface MusicPlayerProps {
  isPlaying: boolean;
  togglePlay: () => void;
}

export const MusicPlayer: React.FC<MusicPlayerProps> = ({ isPlaying, togglePlay }) => {
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    if (!audioRef.current) {
      audioRef.current = new Audio(ASSETS.music);
      audioRef.current.loop = true;
      audioRef.current.volume = 0.5;
    }

    if (isPlaying) {
      audioRef.current.play().catch(e => console.log("Autoplay blocked usually:", e));
    } else {
      audioRef.current.pause();
    }

    return () => {
      // Cleanup not strictly necessary for singleton bg music but good practice
    };
  }, [isPlaying]);

  return (
    <div className="fixed bottom-6 right-6 z-50">
      <button
        onClick={togglePlay}
        className={`
          flex items-center justify-center w-12 h-12 rounded-full border-2 border-black
          shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] transition-all active:shadow-none active:translate-x-1 active:translate-y-1
          ${isPlaying ? 'bg-yellow-400 animate-spin-slow' : 'bg-white'}
        `}
      >
        {isPlaying ? <Music size={20} /> : <Play size={20} fill="currentColor" />}
      </button>
      <style>{`
        @keyframes spin-slow {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        .animate-spin-slow {
          animation: spin-slow 8s linear infinite;
        }
      `}</style>
    </div>
  );
};