import React from 'react';
import { Bidder } from '../types';

interface WinnerDisplayProps {
  bidder: Bidder;
}

const WinnerDisplay: React.FC<WinnerDisplayProps> = ({ bidder }) => {
  return (
    <div className="flex flex-col items-center justify-center w-full h-full absolute inset-0 z-50 bg-black/80 backdrop-blur-sm rounded-[2.5rem] animate-pop-in">
      {/* Background Glow */}
      <div className="absolute inset-0 bg-gradient-to-b from-yellow-500/20 to-purple-600/20 rounded-[2.5rem] animate-pulse"></div>
      
      {/* Confetti / Decor (Simulated with CSS elements) */}
      <div className="absolute top-10 left-10 text-4xl animate-bounce">🎉</div>
      <div className="absolute top-20 right-10 text-4xl animate-bounce" style={{ animationDelay: '0.2s' }}>✨</div>
      <div className="absolute bottom-20 left-10 text-4xl animate-spin-slow">🎈</div>
      <div className="absolute bottom-10 right-10 text-4xl animate-pulse">🎊</div>

      {/* Main Content */}
      <div className="relative flex flex-col items-center z-10 p-6">
        
        {/* Crown Icon */}
        <div className="text-6xl mb-4 drop-shadow-[0_0_15px_rgba(234,179,8,0.8)] animate-bounce">
            👑
        </div>

        {/* Avatar Container with Gold Border */}
        <div className="relative w-40 h-40 mb-6">
            <div className="absolute inset-0 rounded-full border-4 border-yellow-400 animate-ping opacity-20"></div>
            <div className="w-full h-full rounded-full border-8 border-yellow-400 overflow-hidden shadow-[0_0_30px_rgba(234,179,8,0.6)]">
                <img 
                    src={bidder.avatar} 
                    alt={bidder.username} 
                    className="w-full h-full object-cover"
                />
            </div>
            <div className="absolute -bottom-2 -right-2 bg-yellow-400 text-black font-black text-xl w-12 h-12 flex items-center justify-center rounded-full border-4 border-white shadow-lg transform rotate-12">
                #1
            </div>
        </div>

        {/* Winner Info */}
        <h2 className="text-3xl font-black text-white text-center drop-shadow-lg mb-2 bg-gradient-to-r from-yellow-200 via-yellow-400 to-yellow-200 bg-clip-text text-transparent">
            {bidder.username}
        </h2>
        
        <div className="bg-white/10 px-6 py-2 rounded-full border border-yellow-400/50 backdrop-blur-md">
            <span className="text-2xl font-bold text-yellow-300">
                {bidder.coins} <span className="text-sm text-gray-300">COINS</span>
            </span>
        </div>

        <div className="mt-8 text-white font-bold tracking-widest text-lg animate-pulse">
            WINNER
        </div>

      </div>
    </div>
  );
};

export default WinnerDisplay;