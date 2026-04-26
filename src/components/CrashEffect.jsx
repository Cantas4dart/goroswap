import React, { useEffect, useState } from 'react';

export default function CrashEffect() {
  const [phase, setPhase] = useState(0);

  useEffect(() => {
    const timer1 = setTimeout(() => setPhase(1), 500); // Start glitch
    const timer2 = setTimeout(() => setPhase(2), 2000); // Black screen
    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
    };
  }, []);

  if (phase === 0) return null;

  return (
    <div className="fixed inset-0 z-[9999] bg-black overflow-hidden flex items-center justify-center font-mono">
      {phase === 1 && (
        <div className="w-full h-full relative">
          {/* Glitch Overlay */}
          <div className="absolute inset-0 bg-[#000] opacity-50 animate-pulse"></div>
          <div className="absolute inset-0 flex flex-col items-center justify-center text-red-500 text-xl gap-2">
            <div className="animate-bounce">FATAL ERROR: 0x8004210B</div>
            <div className="text-sm opacity-70">MEMORY_MANAGEMENT_FAILURE</div>
            <div className="text-[10px] w-2/3 break-all opacity-50">
              {Array(20).fill("01010110 01110010 01000101 01010010 01010010 01001111 01010010").join(" ")}
            </div>
          </div>
          {/* Simulated scanning lines */}
          <div className="absolute inset-0 pointer-events-none bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.25)_50%),linear-gradient(90deg,rgba(255,0,0,0.06),rgba(0,255,0,0.02),rgba(0,0,255,0.06))] z-[100] bg-[length:100%_2px,3px_100%] shadow-[inset_0_0_100px_rgba(0,0,0,0.5)]"></div>
        </div>
      )}
      {phase === 2 && (
        <div className="w-full h-full bg-black">
          {/* Pure black before reload */}
        </div>
      )}
      <style dangerouslySetInnerHTML={{ __html: `
        @keyframes glitch {
          0% { transform: translate(0); }
          20% { transform: translate(-2px, 2px); }
          40% { transform: translate(-2px, -2px); }
          60% { transform: translate(2px, 2px); }
          80% { transform: translate(2px, -2px); }
          100% { transform: translate(0); }
        }
        .animate-glitch {
          animation: glitch 0.1s infinite;
        }
      `}} />
    </div>
  );
}
