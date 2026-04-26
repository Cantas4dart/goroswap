import React, { useState, useEffect } from 'react'
import { AreaChart, Area, XAxis, Tooltip, ResponsiveContainer, YAxis } from 'recharts'
import { TOKENS } from '../constants/tokens'

// Helper to filter coins for the switcher (only SOL, ETH, BNB)
const CHART_COINS = TOKENS.filter(t => ['SOL', 'ETH', 'BNB'].includes(t.symbol))

// Mock data generator for fallback
const generateMockData = (basePrice) => {
  return Array.from({ length: 24 }).map((_, i) => ({
    time: Date.now() - (23 - i) * 3600000,
    price: basePrice * (1 + (Math.random() * 0.1 - 0.05))
  }))
}

const CustomTooltip = ({ active, payload }) => {
  if (active && payload && payload.length) {
    return (
      <div className="glass-panel px-4 py-3 rounded-xl border border-brand-cyan/20 shadow-[0_0_20px_rgba(0,0,0,0.4)]">
        <p className="text-white font-bold text-lg">${payload[0].value.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</p>
        <p className="text-gray-400 text-xs">{new Date(payload[0].payload.time).toLocaleTimeString()}</p>
      </div>
    )
  }
  return null
}

export default function PriceChart() {
  const [selectedCoin, setSelectedCoin] = useState(CHART_COINS[0])
  const [data, setData] = useState([])
  const [currentPrice, setCurrentPrice] = useState(0)
  const [priceChange, setPriceChange] = useState(0)
  const [loading, setLoading] = useState(true)
  const [isFallback, setIsFallback] = useState(false)

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true)
      setIsFallback(false)
      try {
        const fsym = selectedCoin.symbol
        const tsym = 'USD'
        const limit = 24

        const res = await fetch(`https://min-api.cryptocompare.com/data/v2/histohour?fsym=${fsym}&tsym=${tsym}&limit=${limit}`)
        const json = await res.json()

        if (json.Response === "Success") {
          const klines = json.Data.Data
          const formattedData = klines.map(d => ({
            time: d.time * 1000,
            price: d.close
          }))
          setData(formattedData)
          
          const priceRes = await fetch(`https://min-api.cryptocompare.com/data/pricemultifull?fsyms=${fsym}&tsyms=${tsym}`)
          const priceJson = await priceRes.json()
          const stats = priceJson.RAW[fsym][tsym]
          
          setCurrentPrice(stats.PRICE)
          setPriceChange(stats.CHANGEPCT24HOUR)
        } else {
          throw new Error("CryptoCompare Error")
        }
      } catch (error) {
        console.error("Error fetching price data, using fallback:", error)
        setIsFallback(true)
        const mockBase = selectedCoin.symbol === 'SOL' ? 104.5 : selectedCoin.symbol === 'ETH' ? 2450.2 : 312.8
        setData(generateMockData(mockBase))
        setCurrentPrice(mockBase)
        setPriceChange(2.5)
      } finally {
        setLoading(false)
      }
    }

    fetchData()
    const interval = setInterval(fetchData, 60000) 
    return () => clearInterval(interval)
  }, [selectedCoin])

  return (
    <div className="w-full h-full pb-8 flex flex-col">
      {/* Coin Switcher */}
      <div className="flex gap-4 mb-6 overflow-x-auto pb-2 -mx-2 px-2 scrollbar-none">
        {CHART_COINS.map(coin => (
          <button 
            key={coin.symbol}
            onClick={() => setSelectedCoin(coin)}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl transition-all border shrink-0 ${
              selectedCoin.symbol === coin.symbol 
                ? 'bg-brand-cyan/10 border-brand-cyan text-white shadow-[0_0_15px_rgba(0,240,255,0.2)]' 
                : 'bg-glass-bg border-transparent text-gray-400 hover:text-white hover:border-glass-border'
            }`}
          >
            <img src={coin.logo} alt={coin.symbol} className="w-5 h-5 rounded-full" />
            <span className="font-bold">{coin.symbol}</span>
          </button>
        ))}
      </div>

      <div className="flex items-center justify-between gap-4 mb-2 relative">
        <div className="flex items-center gap-3">
          <div className="relative group">
            <div className="absolute -inset-1 bg-gradient-brand rounded-full blur opacity-25 group-hover:opacity-100 transition duration-1000 group-hover:duration-200"></div>
            <img 
              src={selectedCoin.logo} 
              alt={selectedCoin.symbol} 
              className="relative w-12 h-12 rounded-full bg-black border border-white/10 p-1 shadow-2xl" 
            />
          </div>
          <div>
            <h2 className="text-2xl font-bold tracking-tight">{selectedCoin.symbol}/USD</h2>
            {isFallback && <span className="text-[10px] text-yellow-500 font-bold tracking-tighter uppercase opacity-60">Fallback Data</span>}
          </div>
        </div>
        {!loading && (
          <div className={`px-4 py-1.5 rounded-2xl border text-sm font-bold transition-all duration-500 ${
            priceChange >= 0 
              ? 'bg-green-500/10 border-green-500/20 text-green-400 shadow-[0_0_15px_rgba(34,197,94,0.1)]' 
              : 'bg-red-500/10 border-red-500/20 text-red-400 shadow-[0_0_15px_rgba(239,44,44,0.1)]'
          }`}>
            {priceChange >= 0 ? '+' : ''}{priceChange.toFixed(2)}%
          </div>
        )}
      </div>
      
      <div className="mb-8 min-h-[90px]">
        {loading ? (
          <div className="h-16 w-64 bg-white/5 animate-pulse rounded-2xl mb-2"></div>
        ) : (
          <h3 className="text-6xl sm:text-7xl font-black text-transparent bg-clip-text bg-white tracking-tighter drop-shadow-[0_0_20px_rgba(255,255,255,0.4)]">
            ${currentPrice.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
          </h3>
        )}
        <p className="text-gray-400 mt-1 font-medium tracking-wide">PAST 24 HOURS</p>
      </div>

      <div className="w-full h-[300px] sm:h-[350px] xl:h-[400px] -ml-4 relative">
        {loading && (
          <div className="absolute inset-0 z-20 flex items-center justify-center bg-bg-dark/20 backdrop-blur-[2px]">
            <div className="w-12 h-12 border-4 border-brand-cyan/20 border-t-brand-cyan rounded-full animate-spin"></div>
          </div>
        )}
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data} margin={{ top: 10, right: 0, left: 0, bottom: 0 }}>
            <defs>
              <linearGradient id="colorPrice" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="var(--color-brand-cyan)" stopOpacity={0.6}/>
                <stop offset="95%" stopColor="var(--color-brand-cyan)" stopOpacity={0}/>
              </linearGradient>
            </defs>
            <XAxis dataKey="time" hide />
            <YAxis domain={['auto', 'auto']} hide />
            <Tooltip content={<CustomTooltip />} cursor={{ stroke: 'rgba(0, 240, 255, 0.2)', strokeWidth: 2, strokeDasharray: '4 4' }} />
            <Area 
              type="monotone" 
              dataKey="price" 
              stroke="var(--color-brand-cyan)" 
              strokeWidth={4}
              fillOpacity={1} 
              fill="url(#colorPrice)" 
              style={{ filter: 'drop-shadow(0 0 15px rgba(0,240,255,0.6))' }}
              animationDuration={2000}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      <div className="flex gap-2 mt-6 sm:mt-4 ml-2 overflow-x-auto pb-2 scrollbar-hide">
        {['1H', '1D', '1W', '1M', '1Y'].map((tf) => (
          <button 
            key={tf} 
            className={`px-4 py-1.5 rounded-lg text-sm font-bold transition-all ${
              tf === '1D' 
                ? 'bg-glass-bg text-white border border-brand-cyan/30 shadow-[0_0_10px_rgba(0,240,255,0.2)] scale-105' 
                : 'text-gray-500 hover:text-white hover:bg-glass-bg/50 border border-transparent'
            }`}
          >
            {tf}
          </button>
        ))}
      </div>
    </div>
  )
}