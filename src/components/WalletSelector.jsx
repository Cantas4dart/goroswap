import React from 'react'
import { X, Wallet } from 'lucide-react'
import { useConnect } from 'wagmi'

export default function WalletSelector({ isOpen, onClose }) {
  const { connect, connectors } = useConnect()

  if (!isOpen) return null

  // Filter out any connectors without unique names if necessary, 
  // but usually wagmi/mipd handles this well.
  const availableConnectors = connectors

  const handleConnect = (connector) => {
    connect({ connector })
    onClose()
  }

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/60 backdrop-blur-md animate-[fadeIn_0.2s_ease-out]">
      <div className="glass-panel w-full max-w-sm rounded-3xl overflow-hidden shadow-[0_0_50px_rgba(0,0,0,0.8)] border border-[rgba(255,255,255,0.1)] flex flex-col animate-[scaleUp_0.3s_ease-out]">
        
        <div className="flex items-center justify-between p-6 border-b border-[rgba(255,255,255,0.05)]">
          <h3 className="text-xl font-bold">Connect Wallet</h3>
          <button onClick={onClose} className="p-2 hover:bg-white/10 rounded-full transition-colors text-gray-400 hover:text-white">
            <X size={20} />
          </button>
        </div>

        <div className="p-4 flex flex-col gap-2 max-h-[400px] overflow-y-auto custom-scrollbar">
          {availableConnectors.length === 0 && (
            <div className="text-center py-8 text-gray-500">
              No wallets detected.
            </div>
          )}
          
          {availableConnectors.map((connector) => (
            <button
              key={connector.uid || connector.id}
              onClick={() => handleConnect(connector)}
              className="flex items-center justify-between w-full px-4 py-4 rounded-2xl bg-white/5 hover:bg-white/10 border border-white/5 hover:border-brand-cyan/30 transition-all group"
            >
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-xl bg-bg-dark border border-white/5 flex items-center justify-center overflow-hidden">
                  {connector.icon ? (
                    <img src={connector.icon} alt={connector.name} className="w-6 h-6 object-contain" />
                  ) : (
                    <Wallet size={20} className="text-brand-cyan" />
                  )}
                </div>
                <span className="font-bold text-lg group-hover:text-white transition-colors">{connector.name}</span>
              </div>
              <div className="w-2 h-2 rounded-full bg-brand-cyan opacity-0 group-hover:opacity-100 transition-opacity"></div>
            </button>
          ))}
        </div>

        <div className="p-6 bg-white/[0.02] text-center">
          <p className="text-xs text-gray-500">
            By connecting, you agree to our Terms of Service.
          </p>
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
          width: 6px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: transparent;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: rgba(255, 255, 255, 0.05);
          border-radius: 10px;
        }
      `}} />
    </div>
  )
}
