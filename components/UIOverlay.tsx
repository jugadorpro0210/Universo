import React from 'react';
import { Play, Pause, FastForward, Orbit } from 'lucide-react';

interface Props {
  speed: number;
  setSpeed: (s: number) => void;
  showOrbits: boolean;
  setShowOrbits: (s: boolean) => void;
}

export const UIOverlay: React.FC<Props> = ({ speed, setSpeed, showOrbits, setShowOrbits }) => {
  return (
    <div className="absolute bottom-6 left-6 md:left-1/2 md:-translate-x-1/2 bg-black/60 backdrop-blur-2xl border border-white/10 p-5 rounded-[2rem] shadow-2xl flex flex-col md:flex-row items-center gap-6 text-white z-10 w-[calc(100%-3rem)] md:w-auto transition-all">
      
      {/* Brand Title */}
      <div className="flex flex-col items-center md:items-start select-none">
        <h1 className="text-2xl md:text-3xl font-black tracking-[0.25em] bg-gradient-to-br from-white via-white to-white/30 bg-clip-text text-transparent">
          COSMOS
        </h1>
        <p className="text-[10px] text-white/40 tracking-[0.3em] uppercase mt-1">Stellar Engine</p>
      </div>

      {/* Divider */}
      <div className="h-px w-full md:w-px md:h-12 bg-gradient-to-b from-transparent via-white/20 to-transparent"></div>

      {/* Time Controls */}
      <div className="flex items-center gap-4 w-full md:w-auto justify-between">
        <button
          onClick={() => setSpeed(speed === 0 ? 1 : 0)}
          className="p-3 bg-white/5 hover:bg-white/15 active:scale-95 rounded-full transition-all border border-white/5"
          title={speed === 0 ? "Play Simulation" : "Pause Simulation"}
        >
          {speed === 0 ? <Play size={20} className="fill-white translate-x-[1px]" /> : <Pause size={20} className="fill-white" />}
        </button>

        <div className="flex flex-col w-full md:w-48 gap-2">
           <div className="flex justify-between text-xs font-semibold text-white/50 px-1">
             <span className="uppercase tracking-wider">Time Dilation</span>
             <span>{speed.toFixed(1)}x</span>
           </div>
           <input
             type="range"
             min="0"
             max="10"
             step="0.1"
             value={speed}
             onChange={(e) => setSpeed(parseFloat(e.target.value))}
             className="w-full accent-blue-500 h-1.5 bg-white/10 rounded-lg appearance-none cursor-pointer focus:outline-none"
             style={{
                 background: `linear-gradient(to right, #3b82f6 0%, #3b82f6 ${(speed / 10) * 100}%, rgba(255,255,255,0.1) ${(speed / 10) * 100}%, rgba(255,255,255,0.1) 100%)`
             }}
           />
        </div>

        <button
          onClick={() => setSpeed(10)}
          className="p-3 hover:bg-white/10 rounded-full transition-all text-white/70 hover:text-white hidden md:block"
          title="Max Speed"
        >
          <FastForward size={20} />
        </button>
      </div>

      {/* Divider */}
      <div className="h-px w-full md:w-px md:h-12 bg-gradient-to-b from-transparent via-white/20 to-transparent hidden md:block"></div>

      {/* Toggles */}
      <button
        onClick={() => setShowOrbits(!showOrbits)}
        className={`p-3 md:px-5 md:py-3 rounded-2xl transition-all flex items-center justify-center gap-3 text-sm font-semibold tracking-wide border w-full md:w-auto
          ${showOrbits 
            ? 'bg-blue-500/20 text-blue-400 border-blue-500/30' 
            : 'bg-white/5 hover:bg-white/10 text-white/50 border-white/5'
          }`}
      >
        <Orbit size={18} />
        <span>Orbits</span>
      </button>

    </div>
  );
};
