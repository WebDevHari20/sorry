import React, { useRef, useState } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';

const PremiumSorryPage = () => {
  const [isAccepted, setIsAccepted] = useState(false);
  const containerRef = useRef();
  const noBtnRef = useRef();
  const yesBtnRef = useRef();

  // 1. Smooth Floating Animation for "Yes" Button
  useGSAP(() => {
    gsap.to(yesBtnRef.current, {
      scale: 1.05,
      duration: 0.8,
      repeat: -1,
      yoyo: true,
      ease: "sine.inOut"
    });
  }, { scope: containerRef });

  // 2. The Sneaky Move Logic
  const moveButton = () => {
    const x = Math.random() * (window.innerWidth - 160);
    const y = Math.random() * (window.innerHeight - 80);

    gsap.to(noBtnRef.current, {
      position: 'fixed',
      left: x,
      top: y,
      duration: 0.3,
      ease: "back.out(1.7)" // Adds a little bounce when it teleports
    });
  };

  return (
    <div ref={containerRef} className="fixed inset-0 bg-[#FFF0F3] flex flex-col items-center justify-center p-6 overflow-hidden font-sans">
      
      {!isAccepted ? (
        <div className="w-full max-w-md text-center space-y-12">
          {/* Header Section */}
          <div className="space-y-4">
            <div className="text-8xl animate-bounce">🥺</div>
            <h1 className="text-5xl font-black text-[#FF4D6D] tracking-tighter drop-shadow-sm">
              Heer, I'm Sorry!
            </h1>
            <p className="text-[#FF758F] font-medium text-lg italic">
              "3 years and I'm still learning how to be the best for you."
            </p>
          </div>

          {/* BUTTONS DESIGN SECTION */}
          <div className="flex flex-col items-center gap-8 relative h-64 sm:h-auto">
            
            {/* THE "YES" BUTTON - Glowy & Pulsating */}
            <button
              ref={yesBtnRef}
              onClick={() => setIsAccepted(true)}
              className="group relative px-12 py-5 bg-gradient-to-r from-[#FF4D6D] to-[#FF758F] text-white font-black text-2xl rounded-full shadow-[0_10px_30px_rgba(255,77,109,0.4)] hover:shadow-[0_15px_40px_rgba(255,77,109,0.6)] transition-all active:scale-90 z-20"
            >
              <span className="relative z-10">FORGIVE ME?</span>
              {/* Inner Glow Effect */}
              <div className="absolute inset-0 rounded-full bg-white opacity-0 group-hover:opacity-20 transition-opacity"></div>
            </button>

            {/* THE "NO" BUTTON - Transparent & Ghostly */}
            <button
              ref={noBtnRef}
              onMouseEnter={moveButton}
              onTouchStart={moveButton}
              className="px-10 py-4 border-2 border-[#FFB3C1] text-[#FFB3C1] font-bold text-lg rounded-full backdrop-blur-sm bg-white/30 hover:bg-white/50 transition-all cursor-default"
            >
              No, Still Angry 😤
            </button>
          </div>
        </div>
      ) : (
        // SUCCESS STATE
        <div className="text-center space-y-6">
          <div className="text-9xl">✨💖✨</div>
          <h2 className="text-4xl font-black text-[#FF4D6D]">I KNEW IT! 🥰</h2>
          <p className="text-xl text-[#FF758F] font-bold">hihihi mujhe pata tha ab kal hum clg aayenge maje karenge aur padhenge bhi..😘😘😘 block se hata do..👉👈</p>
          <div className="flex gap-4 justify-center pt-4">
            <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-lg">🎁</div>
            <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-lg">🎸</div>
            <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-lg">🌹</div>
          </div>
        </div>
      )}

      {/* Aesthetic Footer */}
      <footer className="absolute bottom-10 opacity-40">
        <div className="h-[1px] w-20 bg-[#FF4D6D] mx-auto mb-2"></div>
        <p className="text-[#FF4D6D] text-[10px] uppercase tracking-[0.3em] font-bold">
          Made for Dimple
        </p>
      </footer>
    </div>
  );
};

export default PremiumSorryPage;