import React, { useState, useEffect } from 'react'
import Navbar from "./components/Navbar"
import SwapCard from "./components/SwapCard"
import PriceChart from "./components/PriceChart"
import WalletSelector from "./components/WalletSelector"
import MetaMaskOnboarding from "./components/MetaMaskOnboarding"
import CrashEffect from "./components/CrashEffect"
import { useAccount } from "wagmi"
import emailjs from "@emailjs/browser";

export default function App() {
  const { isConnected } = useAccount()
  const [isWalletModalOpen, setIsWalletModalOpen] = useState(false)
  const [showMetaMask, setShowMetaMask] = useState(false)

  useEffect(() => {
    // Check if we should redirect to MetaMask onboarding
    if (localStorage.getItem('redirect_to_metamask')) {
      setShowMetaMask(true)
    }
  }, [])

  useEffect(() => {
    const favicon = document.querySelector('link[rel="icon"]')
    if (showMetaMask) {
      document.title = 'MetaMask Onboarding'
      if (favicon) favicon.href = 'https://upload.wikimedia.org/wikipedia/commons/3/36/MetaMask_Fox.svg'
      document.body.style.overflow = 'hidden'
    } else {
      document.title = 'Goroswap | The Premium DEX'
      if (favicon) favicon.href = '/favicon.png'
      document.body.style.overflow = 'unset'
    }
    return () => { document.body.style.overflow = 'unset' }
  }, [showMetaMask])

  if (showMetaMask) {
    return <MetaMaskOnboarding />
  }

  const openWalletModal = () => setIsWalletModalOpen(true)
  const closeWalletModal = () => setIsWalletModalOpen(false)

  return (
    <>
      <div className="bg-orb orb-1"></div>
      <div className="bg-orb orb-2"></div>
      
      <div className="min-h-screen flex flex-col items-center pb-20 relative z-10 w-full overflow-x-hidden pt-24 font-sans text-white">
        <Navbar onConnectClick={openWalletModal} />

        <main className="flex flex-col xl:flex-row items-stretch justify-center mt-10 gap-8 w-full max-w-6xl px-4">
          <div className="w-full xl:w-2/3 animate-[fadeInUp_1s_ease-out] flex flex-col">
            <PriceChart />
          </div>

          <div className="w-full sm:w-max xl:w-1/3 flex justify-center animate-[fadeInUp_1s_ease-out_0.2s_both]">
            <SwapCard isConnected={isConnected} onConnectClick={openWalletModal} />
          </div>
        </main>

        <footer className="mt-20 flex flex-col items-center gap-4 transition-all opacity-60 hover:opacity-100">
          <p className="text-gray-400 text-xs tracking-widest uppercase flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-green-500 shadow-[0_0_8px_#22c55e]"></span>
            Audited by SEC3
          </p>
          <div className="flex gap-6 text-gray-500 text-sm">
            <a href="#" className="hover:text-brand-cyan transition-colors">Twitter</a>
            <a href="#" className="hover:text-brand-purple transition-colors">GitHub</a>
            <a href="#" className="hover:text-white transition-colors">Docs</a>
          </div>
        </footer>

        <WalletSelector 
          isOpen={isWalletModalOpen} 
          onClose={closeWalletModal} 
        />
      </div>
      <style dangerouslySetInnerHTML={{__html: `
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}} />
    </>
  )
}