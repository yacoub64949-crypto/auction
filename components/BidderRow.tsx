import React, { useEffect, useState, useRef } from 'react';
import { Bidder } from '../types';

interface BidderRowProps {
  bidder: Bidder;
  rank: number;
}

const BidderRow: React.FC<BidderRowProps> = ({ bidder, rank }) => {
  const [showCoinAnim, setShowCoinAnim] = useState(false);
  const [addedAmount, setAddedAmount] = useState(0);
  const prevCoinsRef = useRef(bidder.coins);

  // Detect coin increase to trigger animation
  useEffect(() => {
    if (bidder.coins > prevCoinsRef.current) {
      setAddedAmount(bidder.coins - prevCoinsRef.current);
      setShowCoinAnim(true);
      const timer = setTimeout(() => setShowCoinAnim(false), 1500);
      return () => clearTimeout(timer);
    }
    prevCoinsRef.current = bidder.coins;
  }, [bidder.coins]);

  let containerStyle = 'bg-gradient-to-r from-gray-50 to-gray-200 border-gray-300 text-gray-700';
  let rankIcon = null;
  let scaleClass = 'scale-95 opacity-90'; 

  // Premium Styling Logic
  if (rank === 1) {
    containerStyle = 'bg-gradient-to-r from-yellow-100 via-yellow-50 to-yellow-100 border-yellow-400 text-yellow-900 shadow-[0_0_15px_rgba(234,179,8,0.3)]';
    rankIcon = <span className="text-4xl absolute -right-4 -top-6 drop-shadow-md animate-bounce z-20">👑</span>;
    scaleClass = 'scale-105 z-10';
  } else if (rank === 2) {
    containerStyle = 'bg-gradient-to-r from-slate-200 via-slate-100 to-slate-200 border-slate-400 text-slate-800';
    rankIcon = <span className="text-3xl absolute -right-2 -top-4 drop-shadow-md z-20">🥈</span>;
    scaleClass = 'scale-100 z-0';
  } else if (rank === 3) {
    containerStyle = 'bg-gradient-to-r from-orange-100 via-orange-50 to-orange-100 border-orange-400 text-orange-900';
    rankIcon = <span className="text-3xl absolute -right-2 -top-4 drop-shadow-md z-20">🥉</span>;
    scaleClass = 'scale-95 z-0';
  }

  return (
    <div className={`relative w-full transition-all duration-500 ease-out transform ${scaleClass} mb-3`}>
      <div className={`relative flex items-center p-2 rounded-full border-4 shadow-lg ${containerStyle}`}>
        
        {/* Avatar */}
        <div className={`w-14 h-14 rounded-full overflow-hidden border-2 shrink-0 z-10 relative
            ${rank === 1 ? 'border-yellow-400 shadow-[0_0_10px_gold]' : 'border-white'}
        `}>
          <img src={bidder.avatar} alt={bidder.username} className="w-full h-full object-cover" />
        </div>

        {/* Info */}
        <div className="ml-3 flex-1 flex flex-col justify-center overflow-hidden">
          <span className="font-bold text-lg leading-none truncate w-32 drop-shadow-sm">{bidder.username}</span>
          <span className="text-xs font-semibold opacity-70 truncate text-purple-600">
            {bidder.lastGift ? `Sent ${bidder.lastGift}` : 'Joined'}
          </span>
        </div>

        {/* Coins/Score Area */}
        <div className="flex flex-col items-end mr-10 relative">
           <div className="flex items-center gap-1">
             <span className="font-black text-2xl tracking-tighter">{bidder.coins}</span>
             <span className="text-2xl drop-shadow-sm filter">🪙</span>
           </div>
           
           {/* Floating Coin Animation */}
           {showCoinAnim && (
             <div className="absolute -top-8 right-0 flex flex-col items-center pointer-events-none animate-coin-float z-50">
                <span className="text-green-500 font-black text-lg drop-shadow-sm bg-white/80 px-1 rounded-full">+{addedAmount}</span>
                <span className="text-2xl">🪙</span>
             </div>
           )}
        </div>

        {/* Rank Badge */}
        <div className={`absolute right-0 top-1/2 transform -translate-y-1/2 translate-x-3 w-11 h-11 rounded-full flex items-center justify-center font-black text-xl border-4 shadow-md z-20 bg-white border-gray-200 text-gray-600`}>
          {rank}
        </div>
        
        {rankIcon}
      </div>
    </div>
  );
};

export default BidderRow;