import React, { useState } from 'react'
import { Search, X } from 'lucide-react'
import { TOKENS } from '../constants/tokens'

export default function TokenSelector({ isOpen, onClose, onSelect }) {
  const [search, setSearch] = useState('')

  if (!isOpen) return null

  const filteredTokens = TOKENS.filter(t => 
    t.symbol.toLowerCase().includes(search.toLowerCase()) || 
    t.name.toLowerCase().includes(search.toLowerCase())
  )

  const handleImageError = (e) => {
    e.target.src = 'https://raw.githubusercontent.com/trustwallet/assets/master/blockchains/ethereum/info/logo.png' 
  }

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/60 backdrop-blur-md animate-[fadeIn_0.2s_ease-out]">
      <div className="glass-panel w-full max-w-md rounded-3xl overflow-hidden shadow-[0_0_50px_rgba(0,0,0,0.8)] border border-[rgba(255,255,255,0.1)] flex flex-col animate-[scaleUp_0.3s_ease-out]">
        
        <div className="flex items-center justify-between p-6 border-b border-[rgba(255,255,255,0.05)]">
          <h3 className="text-xl font-bold">Select a token</h3>
          <button onClick={onClose} className="p-2 hover:bg-white/10 rounded-full transition-colors text-gray-400 hover:text-white">
            <X size={20} />
          </button>
        </div>

        <div className="p-4">
          <div className="relative flex items-center bg-[#13141a] rounded-xl border border-[rgba(255,255,255,0.05)] focus-within:border-brand-cyan/50 transition-colors">
            <Search size={18} className="absolute left-4 text-gray-500" />
            <input 
              type="text" 
              placeholder="Search by name or address"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full bg-transparent py-4 pl-12 pr-4 outline-none text-white placeholder:text-gray-500 font-medium"
            />
          </div>
          
          <div className="flex gap-2 mt-4 px-1">
            {TOKENS.slice(0, 4).map(t => (
              <button key={t.symbol} onClick={() => onSelect(t)} className="flex items-center gap-2 bg-glass-bg border border-[rgba(255,255,255,0.05)] rounded-lg px-3 py-1.5 hover:bg-white/10 transition-colors">
                <img src={t.logo} alt={t.symbol} onError={handleImageError} className="w-5 h-5 rounded-full" />
                <span className="text-sm font-bold">{t.symbol}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="h-[400px] overflow-y-auto custom-scrollbar border-t border-[rgba(255,255,255,0.02)]">
          {filteredTokens.length === 0 ? (
            <div className="h-full flex items-center justify-center text-gray-500">
              No tokens found.
            </div>
          ) : (
            filteredTokens.map(t => (
              <button 
                key={t.symbol} 
                onClick={() => onSelect(t)}
                className="w-full flex items-center gap-4 px-6 py-4 hover:bg-white/5 transition-colors text-left"
              >
                <img 
                  src={t.logo} 
                  alt={t.symbol} 
                  onError={handleImageError}
                  className="w-10 h-10 rounded-full bg-black p-0.5 shadow-lg" 
                />
                <div className="flex flex-col">
                  <span className="font-bold text-lg leading-tight">{t.symbol}</span>
                  <span className="text-sm text-gray-500">{t.name}</span>
                </div>
              </button>
            ))
          )}
        </div>
      </div>
      <style dangerouslySetInnerHTML={{__html: `
        @keyframes scaleUp {
          from { opacity: 0; transform: scale(0.95); }
          to { opacity: 1; transform: scale(1); }
        }
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        .custom-scrollbar::-webkit-scrollbar {
          width: 8px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: transparent;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: rgba(255, 255, 255, 0.1);
          border-radius: 10px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background: rgba(255, 255, 255, 0.2);
        }
      `}} />
    </div>
  )
}