import React from 'react';
import { AuctionState } from '../types';

interface TimerDisplayProps {
  seconds: number;
  state: AuctionState;
}

const TimerDisplay: React.FC<TimerDisplayProps> = ({ seconds, state }) => {
  const formatTime = (secs: number) => {
    const m = Math.floor(secs / 60);
    const s = secs % 60;
    return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  const isSnipe = state === AuctionState.SNIPE;
  const isEnded = state === AuctionState.ENDED;

  return (
    <div className="relative w-full flex justify-center items-center mb-6">
      {/* Decorative Banner Behind */}
      <div className={`absolute top-0 w-64 h-16 rounded-xl transform -skew-x-12 border-4 
        ${isSnipe ? 'bg-red-600 border-red-300 shadow-[0_0_20px_red]' : 'bg-gradient-to-r from-orange-400 to-yellow-400 border-white shadow-lg'} z-0 transition-colors duration-300`}>
      </div>
      
      {/* Timer Content */}
      <div className="relative z-10 flex flex-col items-center">
        <h2 className={`text-4xl font-black tracking-wider drop-shadow-md 
          ${isSnipe ? 'text-white animate-pulse' : 'text-white'}`}>
          {isEnded ? "FINISHED" : formatTime(seconds)}
        </h2>
        {isSnipe && !isEnded && (
          <span className="text-yellow-300 font-bold text-lg bg-red-900/80 px-4 rounded mt-1 animate-bounce border border-yellow-500">
            SNIPE MODE!
          </span>
        )}
      </div>

      {/* Decorative Icons */}
      <div className="absolute left-10 -top-4 text-3xl animate-float drop-shadow-lg">⏳</div>
      <div className="absolute right-10 -top-4 text-3xl animate-float drop-shadow-lg" style={{ animationDelay: '1s' }}>⏳</div>
    </div>
  );
};

export default TimerDisplay;