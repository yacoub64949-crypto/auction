import React, { useState, useEffect, useRef, useCallback } from 'react';
import { AuctionState, Bidder } from './types';
import { INITIAL_TIME_SECONDS, SNIPE_DURATION_SECONDS, DEMO_USERS, GIFT_NAMES } from './constants';
import TimerDisplay from './components/TimerDisplay';
import BidderRow from './components/BidderRow';
import ControlPanel from './components/ControlPanel';
import WinnerDisplay from './components/WinnerDisplay';

const App: React.FC = () => {
  // --- State ---
  const [gameState, setGameState] = useState<AuctionState>(AuctionState.IDLE);
  const [mainTimer, setMainTimer] = useState<number>(INITIAL_TIME_SECONDS);
  const [snipeTimer, setSnipeTimer] = useState<number>(SNIPE_DURATION_SECONDS);
  const [bidders, setBidders] = useState<Bidder[]>([]);
  const [bgMode, setBgMode] = useState<'normal' | 'green' | 'transparent'>('normal');
  
  // Refs for intervals to clear them properly
  const timerIntervalRef = useRef<number | null>(null);

  // --- Sound Effects (Simulated) ---
  const playSound = (type: 'tick' | 'alert' | 'end') => {
    // In a real app, you would use new Audio('/path/to/sound.mp3').play();
    console.log(`Playing sound: ${type}`);
  };

  // --- Logic ---

  const handleStart = () => {
    if (gameState === AuctionState.ENDED) {
        handleReset();
        setGameState(AuctionState.RUNNING);
    } else {
        setGameState(AuctionState.RUNNING);
    }
  };

  const handlePause = () => {
    setGameState(AuctionState.PAUSED);
  };

  const handleReset = () => {
    setGameState(AuctionState.IDLE);
    setMainTimer(INITIAL_TIME_SECONDS);
    setSnipeTimer(SNIPE_DURATION_SECONDS);
    setBidders([]);
  };

  const handleAddMainTime = (seconds: number) => {
    setMainTimer(prev => Math.max(0, prev + seconds));
  };

  const handleAddSnipeTime = (seconds: number) => {
    setSnipeTimer(prev => Math.max(0, prev + seconds));
  };

  // --- Timer Tick Logic ---
  useEffect(() => {
    if (timerIntervalRef.current) clearInterval(timerIntervalRef.current);

    if (gameState === AuctionState.RUNNING || gameState === AuctionState.SNIPE) {
      timerIntervalRef.current = window.setInterval(() => {
        
        if (gameState === AuctionState.RUNNING) {
          setMainTimer((prev) => {
            if (prev <= 1) {
              // Main timer finished, enter SNIPE mode
              playSound('alert');
              setGameState(AuctionState.SNIPE);
              // FORCE RESET SNIPE TIMER TO 20s AUTOMATICALLY
              setSnipeTimer(SNIPE_DURATION_SECONDS);
              return 0;
            }
            if (prev <= 10) playSound('tick');
            return prev - 1;
          });
        } else if (gameState === AuctionState.SNIPE) {
          setSnipeTimer((prev) => {
            if (prev <= 1) {
              // Snipe timer finished, END game
              playSound('end');
              setGameState(AuctionState.ENDED);
              return 0;
            }
            if (prev <= 10) playSound('tick');
            return prev - 1;
          });
        }

      }, 1000);
    }

    return () => {
      if (timerIntervalRef.current) clearInterval(timerIntervalRef.current);
    };
  }, [gameState]);


  // --- Simulation Logic & Manual Entry ---
  const processGift = (username: string, avatar: string, coins: number, giftName?: string) => {
    if (gameState === AuctionState.IDLE || gameState === AuctionState.ENDED) {
        // Optional: Allow adding bidders before start? No, stricter is better.
        // But users might want to setup before start. Let's allow it if IDLE.
    }

    setBidders(prev => {
      const existingBidderIndex = prev.findIndex(b => b.username === username);
      let newBidders = [...prev];

      if (existingBidderIndex > -1) {
        // Update existing
        newBidders[existingBidderIndex] = {
          ...newBidders[existingBidderIndex],
          coins: newBidders[existingBidderIndex].coins + coins,
          lastGift: giftName || 'Coins'
        };
      } else {
        // Add new
        newBidders.push({
          id: Date.now().toString(),
          username,
          avatar,
          coins,
          rank: 0, // calculated below
          lastGift: giftName || 'Joined'
        });
      }

      // Sort by coins descending
      newBidders.sort((a, b) => b.coins - a.coins);

      // Assign ranks
      return newBidders.map((b, index) => ({ ...b, rank: index + 1 }));
    });
  };

  const simulateIncomingGift = useCallback(() => {
    const randomUser = DEMO_USERS[Math.floor(Math.random() * DEMO_USERS.length)];
    const randomGift = GIFT_NAMES[Math.floor(Math.random() * GIFT_NAMES.length)];
    const giftValue = Math.floor(Math.random() * 500) + 10; 

    processGift(randomUser.username, randomUser.avatar, giftValue, randomGift);
  }, [gameState]);

  const handleManualGift = (username: string, coins: number) => {
    // Generate a consistent avatar based on username length or char code for manual users
    const avatarId = username.length % 70; 
    const avatar = `https://i.pravatar.cc/100?img=${avatarId}`;
    processGift(username, avatar, coins, 'Manual');
  };

  // --- Styling Constants ---
  const isSnipe = gameState === AuctionState.SNIPE;
  const isEnded = gameState === AuctionState.ENDED;
  const winner = bidders.length > 0 ? bidders[0] : null;

  // Background styles for the "Stream View" wrapper
  const getContainerStyle = () => {
    if (bgMode === 'green') return { backgroundColor: '#00ff00' };
    if (bgMode === 'transparent') return { backgroundImage: 'linear-gradient(45deg, #ccc 25%, transparent 25%), linear-gradient(-45deg, #ccc 25%, transparent 25%), linear-gradient(45deg, transparent 75%, #ccc 75%), linear-gradient(-45deg, transparent 75%, #ccc 75%)', backgroundSize: '20px 20px', backgroundColor: 'white' };
    return { backgroundColor: 'transparent' };
  };

  // The actual card background - PREMIUM GRADIENT instead of white
  const cardBgClass = bgMode === 'transparent' 
    ? 'bg-gradient-to-b from-gray-50/95 to-gray-200/95 backdrop-blur-md' 
    : 'bg-gradient-to-b from-gray-50 to-gray-200';

  return (
    <div className="min-h-screen bg-neutral-950 flex flex-col lg:flex-row items-center justify-center p-4 gap-12 font-sans overflow-x-hidden">
      
      {/* --- LEFT: The OBS Overlay View (Stream Preview) --- */}
      {/* We add an ID here so the user knows what to crop */}
      <div className="flex flex-col items-center">
        <h2 className="text-gray-500 text-xs text-center mb-2 font-mono uppercase tracking-widest bg-gray-900 px-3 py-1 rounded-full border border-gray-700">
            منطقة البث (قم بقص هذا الجزء في البرنامج)
        </h2>
        
        {/* Container that simulates the 'Capture Area' */}
        <div 
            style={getContainerStyle()}
            className={`relative p-8 rounded-xl overflow-hidden transition-all duration-300 border-4 border-dashed border-gray-700 hover:border-gray-500
                ${bgMode === 'normal' ? 'bg-neutral-900' : ''}
            `}
        >
            {/* The Actual Auction Card */}
            <div className={`relative w-[360px] md:w-[400px] ${cardBgClass} rounded-[3rem] p-6 border-8 transition-colors duration-500
            ${isSnipe ? 'border-red-500 shadow-[0_0_50px_rgba(239,68,68,0.6)] snipe-active' : 'border-blue-500 shadow-[0_0_40px_rgba(59,130,246,0.6)]'}
            flex flex-col items-center overflow-hidden min-h-[500px]`}
            >
            
            {/* Conditional Rendering: Show Winner OR Show Game */}
            {isEnded && winner ? (
                <WinnerDisplay bidder={winner} />
            ) : (
                <>
                    {/* Decorative Elements inside the card */}
                    <div className="absolute top-0 left-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10 pointer-events-none"></div>
                    
                    <div className="absolute top-10 left-4 text-orange-400 text-2xl animate-pulse">★</div>
                    <div className="absolute top-20 right-4 text-purple-500 text-xl animate-bounce">★</div>
                    <div className="absolute bottom-10 left-8 text-yellow-400 text-3xl animate-spin-slow">★</div>
                    
                    {/* Header/Timer Area */}
                    <TimerDisplay 
                        seconds={isSnipe ? snipeTimer : mainTimer} 
                        state={gameState} 
                    />

                    {/* Leaderboard Slots */}
                    <div className="w-full flex flex-col gap-2 mt-2 z-10">
                        {/* If empty */}
                        {bidders.length === 0 && (
                            <div className="text-center text-gray-500 mt-12 mb-12 animate-pulse bg-white/50 p-4 rounded-xl border border-gray-200">
                                <p className="font-bold text-xl text-gray-800">انتظار الداعمين...</p>
                                <p className="text-sm mt-2 opacity-70">أرسل الهدايا للمشاركة!</p>
                            </div>
                        )}

                        {/* Top 4 Bidders (Increased to 4 for better look) */}
                        {bidders.slice(0, 4).map((bidder) => (
                            <BidderRow key={bidder.id} bidder={bidder} rank={bidder.rank} />
                        ))}
                    </div>

                    {/* Footer Decoration */}
                    <div className="absolute bottom-0 w-full h-16 bg-gradient-to-t from-gray-300/50 to-transparent pointer-events-none"></div>
                </>
            )}

            </div>
        </div>
      </div>


      {/* --- RIGHT: Admin Control Panel --- */}
      <div className="flex flex-col items-center gap-4 w-full max-w-md">
        <ControlPanel 
          state={gameState}
          bidders={bidders}
          bgMode={bgMode}
          setBgMode={setBgMode}
          onStart={handleStart}
          onPause={handlePause}
          onReset={handleReset}
          onAddMainTime={handleAddMainTime}
          onAddSnipeTime={handleAddSnipeTime}
          onSimulateGift={simulateIncomingGift}
          onManualGift={handleManualGift}
        />

        <div className="bg-neutral-800 p-5 rounded-xl w-full text-sm text-gray-300 leading-relaxed border border-gray-700 shadow-lg">
            <h4 className="font-bold text-white mb-2 text-right border-b border-gray-700 pb-2">كيف أحصل على رابط للموقع؟</h4>
            <div className="text-right text-xs space-y-2" dir="rtl">
                <p>1. قم بتحميل ملفات هذا الكود (Download Code).</p>
                <p>2. اذهب إلى موقع <b><a href="https://app.netlify.com/drop" target="_blank" className="text-blue-400 underline">Netlify Drop</a></b>.</p>
                <p>3. اسحب مجلد "dist" أو المجلد الذي يحتوي على index.html إلى هناك.</p>
                <p>4. سيعطيك Netlify <b>رابطاً مباشراً</b> (Link).</p>
                <p>5. انسخ الرابط وضعه في <b>TikTok Live Studio</b>.</p>
                <p className="text-green-400 font-bold mt-2">نصيحة: ضع الرابط في التيك توك وقص الجزء الأيمن (لوحة التحكم) ليظهر فقط المزاد.</p>
            </div>
        </div>
      </div>

    </div>
  );
};

export default App;