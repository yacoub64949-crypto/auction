import React, { useState } from 'react';
import { AuctionState, Bidder } from '../types';

interface ControlPanelProps {
  state: AuctionState;
  bidders: Bidder[];
  bgMode: 'normal' | 'green' | 'transparent';
  setBgMode: (mode: 'normal' | 'green' | 'transparent') => void;
  onStart: () => void;
  onPause: () => void;
  onReset: () => void;
  onAddMainTime: (seconds: number) => void;
  onAddSnipeTime: (seconds: number) => void;
  onSimulateGift: () => void;
  onManualGift: (username: string, coins: number) => void;
}

const ControlPanel: React.FC<ControlPanelProps> = ({
  state,
  bidders,
  bgMode,
  setBgMode,
  onStart,
  onPause,
  onReset,
  onAddMainTime,
  onAddSnipeTime,
  onSimulateGift,
  onManualGift
}) => {
  const [manualUser, setManualUser] = useState('');
  const [manualCoins, setManualCoins] = useState('');
  const [modifyAmount, setModifyAmount] = useState('100');

  const handleManualSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (manualUser && manualCoins) {
        onManualGift(manualUser, parseInt(manualCoins));
        setManualUser('');
        setManualCoins('');
    }
  };

  return (
    <div className="bg-gray-900 border border-gray-700 p-6 rounded-2xl w-full max-w-md shadow-2xl text-white max-h-[90vh] overflow-y-auto custom-scrollbar">
      <h3 className="text-xl font-bold mb-4 border-b border-gray-700 pb-2 text-white flex justify-between items-center">
        <span>🎛️ لوحة التحكم</span>
        <span className="text-[10px] bg-blue-600 px-2 py-1 rounded text-white">Admin</span>
      </h3>
      
      {/* Manual Input Section */}
      <div className="mb-4 p-4 bg-gray-800 rounded-xl border border-blue-500/30 shadow-inner">
        <label className="text-xs text-blue-300 font-bold uppercase mb-2 block">إضافة داعم جديد (New Entry)</label>
        <form onSubmit={handleManualSubmit} className="flex gap-2">
            <input 
                type="text" 
                placeholder="اسم المستخدم" 
                value={manualUser}
                onChange={(e) => setManualUser(e.target.value)}
                className="flex-1 bg-gray-900 border border-gray-600 rounded px-3 py-2 text-sm focus:border-blue-500 outline-none text-white"
            />
            <input 
                type="number" 
                placeholder="العملات" 
                value={manualCoins}
                onChange={(e) => setManualCoins(e.target.value)}
                className="w-20 bg-gray-900 border border-gray-600 rounded px-3 py-2 text-sm focus:border-blue-500 outline-none text-white"
            />
            <button 
                type="submit"
                className="bg-blue-600 hover:bg-blue-500 text-white font-bold px-4 py-2 rounded text-sm transition-colors"
            >
                Add
            </button>
        </form>
      </div>

      {/* --- Manage Existing Bidders Section (NEW) --- */}
      {bidders.length > 0 && (
        <div className="mb-6 p-3 bg-gray-800/50 rounded-xl border border-gray-700">
           <div className="flex justify-between items-center mb-2">
             <label className="text-xs text-orange-300 font-bold uppercase">تعديل أرصدة المشتركين</label>
             <div className="flex items-center gap-2">
                <span className="text-[10px] text-gray-400">القيمة:</span>
                <input 
                    type="number" 
                    value={modifyAmount} 
                    onChange={(e) => setModifyAmount(e.target.value)} 
                    className="w-16 h-6 bg-gray-900 border border-gray-600 rounded text-center text-xs"
                />
             </div>
           </div>
           
           <div className="max-h-40 overflow-y-auto space-y-1 pr-1">
             {bidders.map((bidder) => (
                <div key={bidder.id} className="flex items-center justify-between bg-gray-900 p-2 rounded border border-gray-800 hover:border-gray-600 transition-colors">
                    <div className="flex items-center gap-2 overflow-hidden">
                        <img src={bidder.avatar} alt="av" className="w-6 h-6 rounded-full border border-gray-600" />
                        <div className="flex flex-col">
                            <span className="text-xs font-bold truncate max-w-[80px]" title={bidder.username}>{bidder.username}</span>
                            <span className="text-[10px] text-yellow-500 font-mono">{bidder.coins}</span>
                        </div>
                    </div>
                    <div className="flex gap-1 shrink-0">
                        <button 
                            onClick={() => onManualGift(bidder.username, -parseInt(modifyAmount || '0'))}
                            className="w-8 h-6 flex items-center justify-center bg-red-900/40 hover:bg-red-600 text-red-200 rounded text-xs border border-red-900/50 transition-colors"
                            title="إنقاص"
                        >
                            -
                        </button>
                        <button 
                            onClick={() => onManualGift(bidder.username, parseInt(modifyAmount || '0'))}
                            className="w-8 h-6 flex items-center justify-center bg-green-900/40 hover:bg-green-600 text-green-200 rounded text-xs border border-green-900/50 transition-colors"
                            title="زيادة"
                        >
                            +
                        </button>
                    </div>
                </div>
             ))}
           </div>
        </div>
      )}

      {/* Main Controls */}
      <div className="grid grid-cols-2 gap-3 mb-6">
        {state === AuctionState.IDLE || state === AuctionState.PAUSED || state === AuctionState.ENDED ? (
          <button 
            onClick={onStart}
            className="bg-green-600 hover:bg-green-700 text-white font-bold py-3 px-4 rounded-xl shadow-[0_4px_0_rgb(21,128,61)] active:shadow-none active:translate-y-1 transition-all"
          >
            {state === AuctionState.PAUSED ? 'استكمال (Resume)' : 'بدء المزاد (Start)'}
          </button>
        ) : (
          <button 
            onClick={onPause}
            className="bg-yellow-600 hover:bg-yellow-700 text-white font-bold py-3 px-4 rounded-xl shadow-[0_4px_0_rgb(161,98,7)] active:shadow-none active:translate-y-1 transition-all"
          >
            إيقاف مؤقت (Pause)
          </button>
        )}
        
        <button 
          onClick={onReset}
          className="bg-red-600 hover:bg-red-700 text-white font-bold py-3 px-4 rounded-xl shadow-[0_4px_0_rgb(185,28,28)] active:shadow-none active:translate-y-1 transition-all"
        >
          إعادة (Reset)
        </button>
      </div>

      <div className="space-y-3 mb-6">
        <div className="flex gap-2">
            <button 
                onClick={() => onAddMainTime(30)}
                className="flex-1 bg-gray-700 hover:bg-gray-600 text-white text-xs font-bold py-2 px-2 rounded-lg transition-colors border border-gray-600"
            >
                +30s وقت
            </button>
            <button 
                onClick={() => onAddMainTime(-30)}
                className="flex-1 bg-gray-800 hover:bg-gray-700 text-gray-400 text-xs font-bold py-2 px-2 rounded-lg transition-colors border border-gray-700"
            >
                -30s وقت
            </button>
        </div>

        <div className="flex gap-2">
            <button 
                onClick={() => onAddSnipeTime(10)}
                className="flex-1 bg-purple-900/50 hover:bg-purple-800/50 text-purple-200 text-xs font-bold py-2 px-2 rounded-lg transition-colors border border-purple-500/30"
            >
                +10s Snipe
            </button>
             <button 
                onClick={() => onAddSnipeTime(20)}
                className="flex-1 bg-purple-600 hover:bg-purple-500 text-white text-xs font-bold py-2 px-2 rounded-lg transition-colors border border-purple-400 shadow-[0_0_10px_rgba(168,85,247,0.4)]"
            >
                +20s Snipe
            </button>
            <button 
                onClick={() => onAddSnipeTime(-10)}
                className="w-16 bg-purple-900/30 hover:bg-purple-800/30 text-purple-300 text-xs font-bold py-2 px-2 rounded-lg transition-colors border border-purple-500/20"
            >
                -10s
            </button>
        </div>
      </div>
      
      {/* OBS Settings */}
      <div className="pt-4 border-t border-gray-700">
        <label className="text-xs text-gray-500 font-bold uppercase mb-2 block text-center">خلفية البث (OBS Background)</label>
        <div className="flex gap-2 justify-center">
            <button 
                onClick={() => setBgMode('normal')}
                className={`px-3 py-1 text-[10px] rounded border ${bgMode === 'normal' ? 'bg-gray-600 border-white' : 'bg-gray-800 border-gray-700 text-gray-500'}`}
            >
                Normal
            </button>
            <button 
                onClick={() => setBgMode('green')}
                className={`px-3 py-1 text-[10px] rounded border ${bgMode === 'green' ? 'bg-green-600 border-white' : 'bg-gray-800 border-gray-700 text-gray-500'}`}
            >
                Green Screen
            </button>
            <button 
                onClick={() => setBgMode('transparent')}
                className={`px-3 py-1 text-[10px] rounded border ${bgMode === 'transparent' ? 'bg-gray-100 text-black border-white' : 'bg-gray-800 border-gray-700 text-gray-500'}`}
            >
                Transparent
            </button>
        </div>
      </div>

    </div>
  );
};

export default ControlPanel;