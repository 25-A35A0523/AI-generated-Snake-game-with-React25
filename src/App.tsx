import React from 'react';
import SnakeGame from './components/SnakeGame';
import MusicPlayer from './components/MusicPlayer';
import { motion } from 'motion/react';
import { Gamepad2, Headphones } from 'lucide-react';

export default function App() {
  return (
    <div className="min-h-screen bg-void-black text-glitch-cyan flex flex-col items-center justify-center p-4 md:p-8 relative overflow-hidden font-pixel">
      {/* Glitch Overlays */}
      <div className="scanlines" />
      <div className="static-noise" />
      
      {/* Background Anomalies */}
      <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-glitch-cyan/5 blur-[120px] rounded-full animate-pulse" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-glitch-magenta/5 blur-[120px] rounded-full animate-pulse" />
      
      <motion.div
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="z-10 w-full max-w-5xl flex flex-col items-center gap-12"
      >
        {/* Header - Cryptic/Machine-like */}
        <header className="text-center space-y-4 animate-tear">
          <div className="flex items-center justify-center gap-4 mb-2">
            <Gamepad2 className="text-glitch-cyan glitch-skew" size={32} />
            <div className="h-1 w-16 bg-glitch-magenta" />
            <Headphones className="text-glitch-magenta glitch-skew" size={32} />
          </div>
          <h1 className="text-6xl md:text-8xl font-black uppercase tracking-tighter italic glitch-text-cyan">
            VOID<span className="glitch-text-magenta ml-2">ARCADE</span>
          </h1>
          <p className="text-sm md:text-base uppercase tracking-[0.5em] opacity-60 glitch-skew">
            [PROTOCOL: SNAKE_V1.0.4] • [STATUS: UNSTABLE]
          </p>
        </header>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start w-full">
          {/* Left Sidebar - Machine Data */}
          <div className="hidden lg:flex lg:col-span-3 flex-col gap-8 pt-12">
            <div className="p-6 glitch-border space-y-4">
              <h4 className="text-sm font-bold uppercase tracking-widest text-glitch-magenta glitch-skew">COMMANDS</h4>
              <ul className="text-xs space-y-3 opacity-80 uppercase">
                <li className="flex justify-between"><span>MOVE</span> <span className="text-glitch-magenta">ARROWS</span></li>
                <li className="flex justify-between"><span>PAUSE</span> <span className="text-glitch-magenta">SPACE</span></li>
                <li className="flex justify-between"><span>REBOOT</span> <span className="text-glitch-magenta">R_KEY</span></li>
              </ul>
            </div>
            <div className="p-6 glitch-border space-y-4">
              <h4 className="text-sm font-bold uppercase tracking-widest text-glitch-cyan glitch-skew">CORE_LOG</h4>
              <div className="flex items-center gap-3">
                <div className="w-3 h-3 bg-glitch-yellow animate-pulse" />
                <span className="text-xs opacity-80 uppercase">AUDIO_ENGINE: ONLINE</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-3 h-3 bg-glitch-yellow animate-pulse" />
                <span className="text-xs opacity-80 uppercase">GAME_CORE: ACTIVE</span>
              </div>
            </div>
          </div>

          {/* Center - Snake Game */}
          <div className="lg:col-span-6 flex flex-col items-center">
            <SnakeGame />
          </div>

          {/* Right Sidebar - Audio Stream */}
          <div className="lg:col-span-3 flex flex-col items-center lg:items-end gap-12">
            <MusicPlayer />
            
            <div className="hidden lg:block w-full p-6 glitch-border text-right">
              <h4 className="text-sm font-bold uppercase tracking-widest text-glitch-magenta mb-6 glitch-skew">QUEUE_DATA</h4>
              <div className="space-y-4">
                <div className="text-xs opacity-40 uppercase">02. CYBER_DRIFT.MP3</div>
                <div className="text-xs opacity-40 uppercase">03. MIDNIGHT_GRID.WAV</div>
              </div>
            </div>
          </div>
        </div>

        {/* Footer - Machine Metadata */}
        <footer className="w-full pt-12 border-t-4 border-glitch-cyan/20 flex flex-col md:flex-row justify-between items-center gap-4 opacity-50 text-xs uppercase tracking-widest">
          <div>© 2026 VOID_ARCADE_DIVISION // [REDACTED]</div>
          <div className="flex gap-8">
            <span>PING: 12MS</span>
            <span>FPS: 60</span>
            <span>BPS: 320K</span>
          </div>
        </footer>
      </motion.div>
    </div>
  );
}
