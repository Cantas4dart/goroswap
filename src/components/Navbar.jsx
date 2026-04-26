import React from 'react'
import { Wallet, Menu, AlertCircle } from 'lucide-react'
import { useAccount, useConnect, useDisconnect } from 'wagmi'

export default function Navbar({ onConnectClick }) {
  const { isConnected, address } = useAccount()
  const { error, isPending } = useConnect()
  const { disconnectAsync } = useDisconnect()
 
  const handleWalletAction = async () => {
    console.log('--- Handle Wallet Action ---');
    console.log('IsConnected:', isConnected);
    
    if (isConnected) {
      try {
        console.log('🔗 Initiating real disconnect...');
        await disconnectAsync()
        console.log('✅ Wallet disconnected from system.');
        window.location.reload();
      } catch (err) {
        console.error('❌ Disconnect failed, forcing manual reset:', err);
        // Fallback: Clear wagmi related storage manually
        localStorage.removeItem('wagmi.store');
        localStorage.removeItem('wagmi.connected');
        localStorage.removeItem('wagmi.wallet');
        localStorage.removeItem('wagmi.recentConnectorId');
        // Final fallback: clear everything to be 100% sure
        sessionStorage.clear();
        window.location.reload();
      }
    } else {
      onConnectClick()
    }
  }

  const formatAddress = (addr) => {
    if (!addr) return ''
    return `${addr.slice(0, 4)}...${addr.slice(-4)}`
  }

  return (
    <nav className="fixed top-0 left-0 right-0 h-20 glass-panel border-b-0 border-x-0 border-t-0 border-b-glass-border z-50 px-6 sm:px-12 flex items-center justify-between">
      <div className="flex items-center gap-3 cursor-pointer group">
        <div className="w-10 h-10 rounded-xl overflow-hidden shadow-[0_0_15px_rgba(138,43,226,0.4)] group-hover:shadow-[0_0_20px_rgba(0,240,255,0.6)] transition-all delay-75">
          <img src="/favicon.png" alt="Goroswap Logo" className="w-full h-full object-cover" />
        </div>
        <h1 className="text-2xl font-bold tracking-tight hidden sm:block text-white">
          Goro<span className="text-gradient">swap</span>
        </h1>
      </div>

      <div className="hidden md:flex items-center gap-8 text-sm font-medium text-gray-300">
        <div className="flex items-center gap-1 hover:text-white transition-colors cursor-pointer">Swap</div>
        <div className="flex items-center gap-1 hover:text-white transition-colors cursor-pointer">Pools</div>
        <div className="flex items-center gap-1 hover:text-white transition-colors cursor-pointer">Stake</div>
      </div>

      <div className="flex items-center gap-4">
        {error && (
          <div className="hidden lg:flex items-center gap-1 text-red-500 text-xs bg-red-500/10 px-2 py-1 rounded-md border border-red-500/20">
            <AlertCircle size={12} />
            Connection Error
          </div>
        )}
        
        <button 
          onClick={handleWalletAction}
          disabled={!isConnected && isPending}
          className="relative inline-flex h-11 overflow-hidden rounded-full p-[1px] focus:outline-none disabled:opacity-50"
        >
          <span className="absolute inset-[-1000%] animate-[spin_3s_linear_infinite] bg-[conic-gradient(from_90deg_at_50%_50%,#8a2be2_0%,#00f0ff_50%,#8a2be2_100%)]" />
          <span className="inline-flex h-full w-full cursor-pointer items-center justify-center rounded-full bg-bg-dark px-6 text-sm font-semibold text-white backdrop-blur-3xl transition-all hover:bg-[rgba(20,20,30,0.8)] gap-2">
            {isPending ? (
              <span className="animate-pulse">Connecting...</span>
            ) : !isConnected ? (
              <>
                <Wallet size={18} />
                Connect Wallet
              </>
            ) : (
              <span className="flex items-center gap-2 group/btn">
                <span className="text-gradient font-bold group-hover/btn:hidden transition-all">{formatAddress(address)}</span>
                <span className="hidden group-hover/btn:inline text-red-400 font-bold transition-all">Disconnect</span>
              </span >
            )}
          </span>
        </button>
      </div>
    </nav>
  )
}