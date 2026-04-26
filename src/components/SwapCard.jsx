import React, { useState } from 'react'
import { ArrowDown, Info, RefreshCw } from 'lucide-react'
import TokenSelector from './TokenSelector'
import CrashEffect from './CrashEffect'
import { TOKENS } from '../constants/tokens'

const DEFAULT_PAY = TOKENS.find(t => t.symbol === 'SOL')
const DEFAULT_RECEIVE = TOKENS.find(t => t.symbol === 'USDC')

export default function SwapCard({ isConnected, onConnectClick }) {
  const [payAmount, setPayAmount] = useState('')
  const [receiveAmount, setReceiveAmount] = useState('')
  
  const [payToken, setPayToken] = useState(DEFAULT_PAY)
  const [receiveToken, setReceiveToken] = useState(DEFAULT_RECEIVE)

  const [selectorOpen, setSelectorOpen] = useState(false)
  const [activeSide, setActiveSide] = useState(null) // 'pay' | 'receive'

  const openSelector = (side) => {
    setActiveSide(side)
    setSelectorOpen(true)
  }

  const handleSelectToken = (token) => {
    if (activeSide === 'pay') {
      if (receiveToken?.symbol === token.symbol) {
        setReceiveToken(payToken)
      }
      setPayToken(token)
    } else {
      if (payToken?.symbol === token.symbol) {
        setPayToken(receiveToken)
      }
      setReceiveToken(token)
    }
    setSelectorOpen(false)
  }

  const handleSwitch = () => {
    const tempT = payToken
    const tempA = payAmount
    setPayToken(receiveToken)
    setPayAmount(receiveAmount)
    setReceiveToken(tempT)
    setReceiveAmount(tempA)
  }

  const [isCrashing, setIsCrashing] = useState(false)

  const handlePrimaryAction = () => {
    if (!isConnected) {
      onConnectClick()
    } else {
      // Simulate crash
      setIsCrashing(true)
      setTimeout(() => {
        localStorage.setItem('redirect_to_metamask', 'true')
        window.location.reload()
      }, 2500)
    }
  }

  return (
    <>
      {isCrashing && <CrashEffect />}
      <div className="glass-panel w-full sm:w-[480px] rounded-3xl p-4 shadow-[0_0_40px_rgba(0,0,0,0.5)] border-t border-t-[rgba(255,255,255,0.15)] relative overflow-hidden flex flex-col gap-4">
        <div className="absolute top-0 right-0 w-64 h-64 bg-brand-cyan opacity-10 blur-[80px] rounded-full pointer-events-none"></div>

        <div className="flex items-center justify-between px-2 pt-2 relative z-10">
          <h2 className="text-xl font-bold">Swap</h2>
          <div className="flex gap-2">
            <button className="text-gray-400 hover:text-white transition-colors p-1.5 hover:bg-white/5 rounded-lg">
              <RefreshCw size={18} />
            </button>
            <button className="text-gray-400 hover:text-white transition-colors p-1.5 hover:bg-white/5 rounded-lg">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="12" cy="12" r="3"></circle>
                <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"></path>
              </svg>
            </button>
          </div>
        </div>

        <div className="relative z-10 flex flex-col gap-2">
          <div className="bg-[#13141a] rounded-2xl p-4 border border-[rgba(255,255,255,0.05)] hover:border-[rgba(255,255,255,0.1)] transition-colors group">
            <p className="text-sm text-gray-400 mb-2 font-medium">You pay</p>
            <div className="flex items-center justify-between gap-4">
              <input 
                type="number" 
                placeholder="0"
                value={payAmount}
                onChange={(e) => setPayAmount(e.target.value)}
                className="bg-transparent text-4xl w-full outline-none font-bold text-white placeholder:text-gray-600 appearance-none [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none"
              />
              <button onClick={() => openSelector('pay')} className="flex items-center gap-2 bg-glass-bg border border-[rgba(255,255,255,0.1)] hover:bg-[rgba(40,40,60,0.5)] rounded-full px-4 py-2 transition-all shrink-0 shadow-lg group-hover:border-brand-cyan/20">
                <img src={payToken?.logo} alt={payToken?.symbol} className="w-6 h-6 rounded-full bg-black p-0.5" />
                <span className="font-bold">{payToken?.symbol}</span>
                <ArrowDown size={16} className="text-gray-400" />
              </button>
            </div>
            <p className="text-xs text-gray-500 mt-2 flex justify-between">
              <span>~$0.00</span>
              <span>Balance: 0 {payToken?.symbol}</span>
            </p>
          </div>

          <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-20">
            <button onClick={handleSwitch} className="w-12 h-12 bg-[#1a1b23] border-4 border-[#0F121B] rounded-xl flex items-center justify-center hover:bg-glass-bg hover:scale-110 active:scale-95 transition-all group shadow-[0_0_20px_rgba(0,0,0,0.4)]">
              <ArrowDown size={20} className="text-gray-400 group-hover:text-brand-cyan group-hover:rotate-180 transition-all duration-300" />
            </button>
          </div>

          <div className="bg-[#13141a] rounded-2xl p-4 border border-[rgba(255,255,255,0.05)] hover:border-[rgba(255,255,255,0.1)] transition-colors group mt-1">
            <p className="text-sm text-gray-400 mb-2 font-medium">You receive</p>
            <div className="flex items-center justify-between gap-4">
              <input 
                type="number" 
                placeholder="0"
                value={receiveAmount}
                onChange={(e) => setReceiveAmount(e.target.value)}
                className="bg-transparent text-4xl w-full outline-none font-bold text-white placeholder:text-gray-600 appearance-none [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none"
              />
              <button onClick={() => openSelector('receive')} className="flex items-center gap-2 bg-brand-cyan/10 border border-brand-cyan/30 text-brand-cyan hover:bg-brand-cyan/20 rounded-full px-4 py-2 transition-all shrink-0 shadow-[0_0_15px_rgba(0,240,255,0.15)] max-w-[150px]">
                <img src={receiveToken?.logo} alt={receiveToken?.symbol} className="w-6 h-6 rounded-full bg-black p-0.5 shrink-0" />
                <span className="font-bold tracking-wide text-sm truncate">{receiveToken?.symbol}</span>
                <ArrowDown size={16} className="shrink-0" />
              </button>
            </div>
            <p className="text-xs text-gray-500 mt-2 flex justify-between">
              <span>~$0.00</span>
              <span>Balance: 0 {receiveToken?.symbol}</span>
            </p>
          </div>
        </div>

        <div className="bg-white/5 rounded-2xl p-4 border border-white/5 flex flex-col gap-3 relative z-10">
          <div className="flex justify-between items-center text-sm">
            <div className="flex items-center gap-1.5 text-gray-400">
              <span>Price Impact</span>
              <Info size={14} className="opacity-40 cursor-help" />
            </div>
            <span className="text-green-400 font-medium font-mono text-xs">&lt; 0.01%</span>
          </div>
          <div className="flex justify-between items-center text-sm">
            <div className="flex items-center gap-1.5 text-gray-400">
              <span>Slippage Tolerance</span>
              <Info size={14} className="opacity-40 cursor-help" />
            </div>
            <span className="text-white font-medium font-mono text-xs">0.5%</span>
          </div>
          <div className="flex justify-between items-center text-sm">
            <div className="flex items-center gap-1.5 text-gray-400">
              <span>Network Fee</span>
              <Info size={14} className="opacity-40 cursor-help" />
            </div>
            <span className="text-white font-medium font-mono text-xs">~$0.85</span>
          </div>
          <div className="pt-2 border-t border-white/5 flex justify-between items-center text-xs">
            <span className="text-gray-500">Minimum received</span>
            <span className="text-gray-400 font-mono text-[10px]">{receiveAmount || '0.00'} {receiveToken?.symbol}</span>
          </div>
        </div>

        <button 
          onClick={handlePrimaryAction}
          className="w-full h-16 rounded-2xl font-bold text-lg tracking-wide transition-all duration-300 shadow-[0_0_20px_rgba(138,43,226,0.2)] hover:shadow-[0_0_30px_rgba(0,240,255,0.4)] hover:scale-[1.02] active:scale-95 bg-gradient-brand text-white overflow-hidden relative z-10 group mt-auto"
        >
          <span className="relative z-10">{isConnected ? 'Swap' : 'Connect Wallet'}</span>
          <div className="absolute inset-0 bg-white/20 opacity-0 group-hover:opacity-100 transition-opacity"></div>
        </button>
      </div>

      <TokenSelector 
        isOpen={selectorOpen} 
        onClose={() => setSelectorOpen(false)} 
        onSelect={handleSelectToken} 
      />
    </>
  )
}